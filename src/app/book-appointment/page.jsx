'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';
import { useRouter } from 'next/navigation';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import StarRating from '../../components/ui/StarRating.jsx';
import styles from './BookAppointment.module.css';

export default function BookAppointment() {
  const { user, token, sendOtp, verifyOtp } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1); // Steps: 1 -> 2 -> 3 -> 4 (OTP if guest) -> 5 (Success)
  
  // API loaded states
  const [cities, setCities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  
  // Form states
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCityId, setSelectedCityId] = useState('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState('');
  const [selectedTreatmentName, setSelectedTreatmentName] = useState('');
  const [selectedTreatmentSlug, setSelectedTreatmentSlug] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  // Guest OTP States
  const [otpCode, setOtpCode] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  // Status states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [createdAppointment, setCreatedAppointment] = useState(null);

  // Load cities & categories
  useEffect(() => {
    async function loadData() {
      try {
        const citiesRes = await api.getCities();
        const categoriesRes = await api.getCategories();
        setCities(citiesRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();
  }, []);

  // Pre-fill user data if logged in
  useEffect(() => {
    if (user) {
      setPatientName(user.name || '');
      setPhone(user.phone || '');
      setEmail(user.email || '');
    }
  }, [user]);

  // Load treatments when category changes
  useEffect(() => {
    if (!selectedCategorySlug) {
      setTreatments([]);
      setSelectedTreatmentName('');
      setSelectedTreatmentSlug('');
      return;
    }

    async function loadTreatments() {
      try {
        const res = await api.getTreatments(selectedCategorySlug);
        setTreatments(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadTreatments();
  }, [selectedCategorySlug]);

  // Load doctors when city or treatment selection changes
  useEffect(() => {
    if (!selectedCityId || !selectedTreatmentSlug) {
      setDoctors([]);
      setSelectedDoctor(null);
      return;
    }

    async function loadDoctors() {
      try {
        const city = cities.find(c => c.id === parseInt(selectedCityId, 10));
        const res = await api.getDoctors({
          city: city?.slug,
          treatment: selectedTreatmentSlug,
        });
        setDoctors(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadDoctors();
  }, [selectedCityId, selectedTreatmentSlug, cities]);

  // Resend Timer logic
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleNextStep = () => {
    setError('');
    if (step === 1) {
      if (!patientName.trim()) {
        setError('Patient name is required');
        return;
      }
      if (!/^\d{10}$/.test(phone)) {
        setError('Phone number must be exactly 10 digits');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedCityId) {
        setError('Please select a city');
        return;
      }
      if (!selectedTreatmentName) {
        setError('Please select a surgical treatment');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!preferredDate) {
        setError('Please select a preferred date for the appointment');
        return;
      }
      
      // If user is already logged in, we can proceed to book directly!
      if (token || user) {
        submitBooking();
      } else {
        // Guest users must undergo OTP verification
        sendGuestOtp();
      }
    }
  };

  const sendGuestOtp = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await sendOtp(phone);
      if (res.success) {
        setStep(4);
        setResendTimer(30);
        if (res.devOtp) {
          setDevOtpHint(res.devOtp);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to send OTP verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setError('');
    setOtpCode('');
    setLoading(true);
    try {
      const res = await sendOtp(phone);
      if (res.success) {
        setResendTimer(30);
        if (res.devOtp) {
          setDevOtpHint(res.devOtp);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to resend verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerification = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otpCode)) {
      setError('Please enter a 6-digit OTP code');
      return;
    }

    setLoading(true);
    setError('');
    try {
      // 1. Verify OTP (which logs in the user and sets token in localStorage)
      const res = await verifyOtp(phone, otpCode);
      if (res.success) {
        // 2. Submit the appointment booking using the verified session
        submitBooking();
      }
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please check the code and try again.');
      setLoading(false);
    }
  };

  const submitBooking = async () => {
    setLoading(true);
    setError('');
    try {
      const apptData = {
        patientName,
        phone,
        email: email || null,
        cityId: parseInt(selectedCityId, 10),
        treatmentName: selectedTreatmentName,
        doctorName: selectedDoctor ? selectedDoctor.name : null,
        preferredDate: new Date(preferredDate).toISOString(),
        notes: notes || null,
        source: 'booking_portal',
      };

      const res = await api.createAppointment(apptData);
      if (res.success) {
        setCreatedAppointment(res.data);
        setStep(5); // Success step
      }
    } catch (err) {
      setError(err.message || 'Failed to request appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTreatmentChange = (e) => {
    const val = e.target.value;
    setSelectedTreatmentName(val);
    const matched = treatments.find(t => t.name === val);
    setSelectedTreatmentSlug(matched ? matched.slug : '');
  };

  // Get current date formatted for input restriction (min date is today)
  const getTodayString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className={`container ${styles.bookingWrapper}`}>
      {/* Step Header */}
      {step < 5 ? (
        <div className={styles.progressHeader}>
          <h1>Schedule Free Care Consultation</h1>
          <p className="text-muted">Fill in patient details to coordinate hospitalization and surgery services.</p>
          
          <div className={styles.stepsBar}>
            <div className={`${styles.stepNode} ${step >= 1 ? styles.stepActive : ''}`}>
              <span>1</span>
              <p>Demographics</p>
            </div>
            <div className={styles.stepConnector} />
            <div className={`${styles.stepNode} ${step >= 2 ? styles.stepActive : ''}`}>
              <span>2</span>
              <p>Treatment</p>
            </div>
            <div className={styles.stepConnector} />
            <div className={`${styles.stepNode} ${step >= 3 ? styles.stepActive : ''}`}>
              <span>3</span>
              <p>Preferences</p>
            </div>
            {(!token && !user) ? (
              <>
                <div className={styles.stepConnector} />
                <div className={`${styles.stepNode} ${step >= 4 ? styles.stepActive : ''}`}>
                  <span>4</span>
                  <p>Verification</p>
                </div>
              </>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className={styles.formContainer}>
        {error ? <div className={styles.errorAlert}>{error}</div> : null}

        {/* STEP 1: Demographics */}
        {step === 1 ? (
          <div className={styles.stepBox}>
            <h3>Patient Contact Information</h3>
            <div className={styles.formGroup}>
              <label>Full Patient Name*</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter patient full name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Phone Number*</label>
              <div className={styles.phoneInputRow}>
                <span>+91</span>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  disabled={user !== null}
                  required
                />
              </div>
              {user ? <span className={styles.infoSpan}>Locked to authenticated account</span> : null}
            </div>

            <div className={styles.formGroup}>
              <label>Email Address (Optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email for surgery roadmaps"
              />
            </div>

            <Button variant="primary" size="lg" onClick={handleNextStep} style={{ marginTop: '1rem' }}>
              Next: Treatment Details
            </Button>
          </div>
        ) : null}

        {/* STEP 2: Treatment & Location */}
        {step === 2 ? (
          <div className={styles.stepBox}>
            <h3>Surgical Category & Location</h3>
            
            <div className={styles.formGroup}>
              <label>Select Location City*</label>
              <select value={selectedCityId} onChange={(e) => setSelectedCityId(e.target.value)} required>
                <option value="">-- Choose City --</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Medical Category</label>
              <select value={selectedCategorySlug} onChange={(e) => setSelectedCategorySlug(e.target.value)}>
                <option value="">-- Optional: Filter by Category --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Surgical Procedure / Disease*</label>
              <select 
                value={selectedTreatmentName} 
                onChange={handleTreatmentChange} 
                disabled={!selectedCategorySlug && treatments.length === 0}
                required
              >
                <option value="">-- Select Surgery --</option>
                {treatments.map((t) => (
                  <option key={t.id} value={t.name}>{t.name}</option>
                ))}
              </select>
              {!selectedCategorySlug ? (
                <span className={styles.infoSpan}>Please select a medical category first to list procedures.</span>
              ) : null}
            </div>

            <div className={styles.buttonRow}>
              <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button variant="primary" size="lg" onClick={handleNextStep}>
                Next: Choose Slots
              </Button>
            </div>
          </div>
        ) : null}

        {/* STEP 3: Doctor Selection & Date */}
        {step === 3 ? (
          <div className={styles.stepBox}>
            <h3>Choose Preferred Schedule</h3>

            {/* Doctors list selection */}
            <div className={styles.formGroup}>
              <label>Choose Specialist (Optional)</label>
              {doctors.length > 0 ? (
                <div className={styles.docSelectGrid}>
                  {doctors.map((doc) => (
                    <div 
                      key={doc.id}
                      onClick={() => setSelectedDoctor(selectedDoctor?.id === doc.id ? null : doc)}
                      className={`${styles.docSelectCard} ${selectedDoctor?.id === doc.id ? styles.selectedDoc : ''}`}
                    >
                      <h4>{doc.name}</h4>
                      <p className={styles.docSpec}>{doc.specialization}</p>
                      <StarRating rating={doc.rating} showLabel={false} />
                      <span className={styles.docFee}>Fee: ₹{doc.consultationFee || 'Free'}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.noDocAlert}>
                  No active surgeons listed for this disease in your city. Our coordinator will match and assign the best surgeon during callback.
                </div>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>Preferred Consultation Date*</label>
              <input
                type="date"
                min={getTodayString()}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Surgical History / Doctor Notes (Optional)</label>
              <textarea
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention any symptoms, past reports, or details..."
                className={styles.textarea}
              />
            </div>

            <div className={styles.buttonRow}>
              <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button variant="primary" size="lg" onClick={handleNextStep} isLoading={loading}>
                {user || token ? 'Book Appointment' : 'Next: Verify Phone'}
              </Button>
            </div>
          </div>
        ) : null}

        {/* STEP 4: Guest OTP verification */}
        {step === 4 ? (
          <div className={styles.stepBox}>
            <h3>Verify Mobile Connection</h3>
            <p className="text-muted">
              We have sent a verification code to <strong>+91 {phone}</strong>. Verify to register your patient profile and confirm the booking.
            </p>

            <form onSubmit={handleOtpVerification} className={styles.otpForm}>
              <div className={styles.formGroup}>
                <label>6-Digit Verification Code</label>
                <input
                  type="tel"
                  maxLength="6"
                  placeholder="Enter OTP"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className={styles.otpInput}
                  required
                />
              </div>

              {devOtpHint ? (
                <div className={styles.devHint}>
                  💡 Dev Mode OTP: <strong>{devOtpHint}</strong>
                </div>
              ) : null}

              <Button type="submit" variant="primary" size="lg" isLoading={loading} style={{ width: '100%', marginTop: '1rem' }}>
                Verify & Book Surgery
              </Button>
            </form>

            <div className={styles.resendRow}>
              <button 
                type="button" 
                onClick={handleResendOtp} 
                disabled={resendTimer > 0 || loading}
                className={resendTimer > 0 ? styles.resendDisabled : styles.resendActive}
              >
                {resendTimer > 0 ? `Resend code in ${resendTimer}s` : 'Resend Code'}
              </button>
              <button type="button" onClick={() => { setStep(3); setError(''); }} disabled={loading} className={styles.changeBtn}>
                Adjust Date
              </button>
            </div>
          </div>
        ) : null}

        {/* STEP 5: Success Landing */}
        {step === 5 ? (
          <div className={styles.successBox}>
            <div className={styles.successIcon}>✓</div>
            <h2>Consultation Requested Successfully!</h2>
            <p className="text-muted">
              Thank you for choosing DIALYNX. A medical coordinator in your city will call you back within 15 minutes to verify insurance records and confirm the clinic/hospital slot.
            </p>

            {createdAppointment ? (
              <div className={styles.summaryCard}>
                <h4>Appointment Details</h4>
                <div className={styles.summaryGrid}>
                  <div>
                    <span>Patient Name:</span>
                    <strong>{createdAppointment.patientName}</strong>
                  </div>
                  <div>
                    <span>Surgical Need:</span>
                    <strong>{createdAppointment.treatmentName}</strong>
                  </div>
                  <div>
                    <span>Location:</span>
                    <strong>{createdAppointment.city?.name}</strong>
                  </div>
                  <div>
                    <span>Doctor Choice:</span>
                    <strong>{createdAppointment.doctorName || 'Coordinator Assigned'}</strong>
                  </div>
                  <div>
                    <span>Date:</span>
                    <strong>
                      {createdAppointment.preferredDate 
                        ? new Date(createdAppointment.preferredDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
                        : 'Coordinating during callback'}
                    </strong>
                  </div>
                </div>
              </div>
            ) : null}

            <Button variant="primary" size="lg" onClick={() => router.push('/dashboard')} style={{ marginTop: '2rem' }}>
              Proceed to Patient Dashboard
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
