'use client';

import { useState } from 'react';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import HeaderLeadForm from './Header.jsx'; // We can re-use the LeadForm inside Header or import it
import styles from './MobileFloatingCTA.module.css';

// To reuse the LeadForm, we can import it. But since it was inside Header.jsx as a helper, let's copy the same lead form to a shared file, or let's create a small lead form inside a UI modal. Let's make an inline version or import it.
// Let's import api in this file and define an inline LeadForm to keep components standalone.
import { api } from '../../lib/api.js';

export default function MobileFloatingCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className={styles.ctaContainer}>
        <a href="tel:+918005550199" className={styles.callBtn}>
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
          </svg>
          <span>Call Us</span>
        </a>
        <button className={styles.bookBtn} onClick={() => setIsModalOpen(true)}>
          Book Free Appointment
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Book a Free Consultation"
      >
        <LeadForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
}

function LeadForm({ onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityId, setCityId] = useState('');
  const [treatment, setTreatment] = useState('');
  const [cities, setCities] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const loadData = async () => {
    try {
      const cityRes = await api.getCities();
      const treatRes = await api.getTreatments();
      setCities(cityRes.data);
      setTreatments(treatRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useState(() => {
    loadData();
  }, []);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required';
    if (!phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(phone)) errs.phone = 'Phone must be exactly 10 digits';
    if (!cityId) errs.cityId = 'Please select a city';
    if (!treatment) errs.treatment = 'Please select a treatment';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await api.createAppointment({
        patientName: name,
        phone,
        cityId: parseInt(cityId, 10),
        treatmentName: treatment,
        source: 'mobile_floating_cta',
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      setErrors({ api: 'Booking failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className={styles.successForm}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="var(--color-success)">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <h4>Booking Submitted!</h4>
        <p>A DIALYNX medical coordinator will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form className={styles.leadForm} onSubmit={handleSubmit}>
      {errors.api ? <div className={styles.apiError}>{errors.api}</div> : null}
      
      <div className={styles.formGroup}>
        <label>Patient Name*</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter patient name"
          required
        />
        {errors.name ? <span className={styles.errorSpan}>{errors.name}</span> : null}
      </div>

      <div className={styles.formGroup}>
        <label>Phone Number*</label>
        <div className={styles.phoneInputWrapper}>
          <span className={styles.countryCode}>+91</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            placeholder="10-digit mobile number"
            maxLength="10"
            required
          />
        </div>
        {errors.phone ? <span className={styles.errorSpan}>{errors.phone}</span> : null}
      </div>

      <div className={styles.formGroup}>
        <label>Select City*</label>
        <select value={cityId} onChange={(e) => setCityId(e.target.value)} required>
          <option value="">-- Choose City --</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        {errors.cityId ? <span className={styles.errorSpan}>{errors.cityId}</span> : null}
      </div>

      <div className={styles.formGroup}>
        <label>Select Treatment / Disease*</label>
        <select value={treatment} onChange={(e) => setTreatment(e.target.value)} required>
          <option value="">-- Choose Disease --</option>
          {treatments.map((t) => (
            <option key={t.id} value={t.name}>{t.name}</option>
          ))}
        </select>
        {errors.treatment ? <span className={styles.errorSpan}>{errors.treatment}</span> : null}
      </div>

      <Button variant="primary" size="lg" type="submit" isLoading={isSubmitting}>
        Confirm Free Appointment
      </Button>
    </form>
  );
}
