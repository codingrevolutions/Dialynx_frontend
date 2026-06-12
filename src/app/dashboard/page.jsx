'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';
import { useRouter } from 'next/navigation';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import styles from './Dashboard.module.css';

export default function UserDashboard() {
  const { user, loading, logout, openLogin } = useAuth();
  const router = useRouter();

  const [appointments, setAppointments] = useState([]);
  const [fetchingAppts, setFetchingAppts] = useState(true);
  const [selectedAppt, setSelectedAppt] = useState(null);

  // Profile Edit States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

  // Route protection
  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
      openLogin();
    }
  }, [user, loading, router, openLogin]);

  // Load profile values when user details are available
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      loadAppointments();
    }
  }, [user]);

  async function loadAppointments() {
    setFetchingAppts(true);
    try {
      const res = await api.getMyAppointments();
      setAppointments(res.data);
      if (res.data.length > 0) {
        setSelectedAppt(res.data[0]); // Auto-select first appointment
      }
    } catch (err) {
      console.error('Failed to load user appointments', err);
    } finally {
      setFetchingAppts(false);
    }
  }

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileMessage({ type: '', text: '' });

    try {
      const res = await api.updateCurrentUser({ name, email });
      if (res.success) {
        setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
        // Refresh token page will update local user info automatically on reload,
        // but let's refresh the current view
        window.location.reload();
      }
    } catch (err) {
      setProfileMessage({ type: 'error', text: err.message || 'Failed to update profile.' });
    } finally {
      setProfileSaving(false);
    }
  };

  // Helper to map status to step index in visual stepper
  const getStatusStepIndex = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 0;
      case 'confirmed':
        return 1;
      case 'admitted':
        return 2;
      case 'surgery_done':
        return 3;
      case 'discharged':
        return 4;
      case 'completed':
        return 5;
      default:
        return 0; // Default to booking state
    }
  };

  const stepsList = [
    { label: 'Booking', desc: 'Appointment booked successfully' },
    { label: 'Diagnostics', desc: 'Pre-surgery tests & consultations' },
    { label: 'Admission', desc: 'Admitted to partner hospital' },
    { label: 'Surgery Done', desc: 'Elective procedure completed' },
    { label: 'Discharge', desc: 'Post-surgery discharge approved' },
    { label: 'Follow-up', desc: 'Scheduled recovery assessments' },
  ];

  if (loading || !user) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading your medical panel...</p>
      </div>
    );
  }

  return (
    <div className={`container ${styles.dashboardGrid}`}>
      {/* 1. Left Sidebar: Profile Panel */}
      <aside className={styles.profilePanel}>
        <Card className={styles.profileCard} hover={false}>
          <div className={styles.avatarLarge}>
            {name ? name.substring(0, 2).toUpperCase() : 'PT'}
          </div>
          <h3>{name || 'DIALYNX Patient'}</h3>
          <span className={styles.phoneLabel}>📱 +91 {user.phone}</span>

          <form onSubmit={handleProfileUpdate} className={styles.profileForm}>
            {profileMessage.text ? (
              <div className={`${styles.message} ${styles[profileMessage.type]}`}>
                {profileMessage.text}
              </div>
            ) : null}

            <div className={styles.formGroup}>
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter patient name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email for receipts"
                required
              />
            </div>

            <Button type="submit" variant="primary" size="md" isLoading={profileSaving} style={{ width: '100%' }}>
              Save Details
            </Button>
          </form>

          <Button variant="outline" size="sm" onClick={logout} className={styles.logoutBtn} style={{ width: '100%', marginTop: '1.5rem' }}>
            Logout Account
          </Button>
        </Card>
      </aside>

      {/* 2. Right Content: Appointments & Stepper */}
      <main className={styles.appointmentsPanel}>
        <div className={styles.panelHeader}>
          <h2>My Scheduled Treatments</h2>
          <p className="text-muted">Track treatment schedules, surgery plans, and follow-ups dynamically.</p>
        </div>

        {fetchingAppts ? (
          <div className={styles.loadingAppointments}>
            <div className={styles.spinner}></div>
            <p>Fetching appointments list...</p>
          </div>
        ) : appointments.length === 0 ? (
          <Card className={styles.noApptsCard} hover={false}>
            <div className={styles.alertIcon}>🏥</div>
            <h3>No Active Appointments Found</h3>
            <p className="text-muted">You currently do not have any surgical operations or doctor visits scheduled.</p>
            <Button variant="primary" size="md" onClick={() => router.push('/book-appointment')}>
              Schedule Free Consult Now
            </Button>
          </Card>
        ) : (
          <div className={styles.appointmentsContent}>
            {/* List of appointments */}
            <div className={styles.apptsList}>
              {appointments.map((appt) => (
                <div
                  key={appt.id}
                  onClick={() => setSelectedAppt(appt)}
                  className={`${styles.apptCard} ${selectedAppt?.id === appt.id ? styles.activeAppt : ''}`}
                >
                  <div className={styles.apptCardHeader}>
                    <h4>{appt.treatmentName}</h4>
                    <Badge variant={appt.status === 'pending' ? 'warning' : appt.status === 'confirmed' ? 'success' : 'info'}>
                      {appt.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className={styles.doctorText}>🧑‍⚕️ {appt.doctorName || 'Assigned Surgeon'}</p>
                  <p className={styles.detailsText}>📍 {appt.city?.name || 'Local Hospital'}</p>
                  <span className={styles.dateLabel}>
                    📅 {appt.preferredDate ? new Date(appt.preferredDate).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : 'Date Pending'}
                  </span>
                </div>
              ))}
            </div>

            {/* Stepper Details */}
            {selectedAppt ? (
              <div className={styles.apptDetailPanel}>
                <Card className={styles.stepperCard} hover={false}>
                  <div className={styles.detailHeader}>
                    <h3>Treatment Progress Roadmap</h3>
                    <span>Booking ID: #DL-{selectedAppt.id}</span>
                  </div>

                  {/* Stepper Steps UI */}
                  <div className={styles.stepperWrapper}>
                    {stepsList.map((stepItem, idx) => {
                      const currentIdx = getStatusStepIndex(selectedAppt.status);
                      const isCompleted = idx < currentIdx;
                      const isActive = idx === currentIdx;
                      
                      return (
                        <div
                          key={idx}
                          className={`${styles.stepRow} ${isCompleted ? styles.completedStep : ''} ${isActive ? styles.activeStep : ''}`}
                        >
                          <div className={styles.stepIndicator}>
                            {isCompleted ? (
                              <span className={styles.checkIcon}>✓</span>
                            ) : (
                              <span className={styles.stepNum}>{idx + 1}</span>
                            )}
                            <div className={styles.stepLine} />
                          </div>
                          <div className={styles.stepInfo}>
                            <h4>{stepItem.label}</h4>
                            <p>{isActive ? stepItem.desc : isCompleted ? 'Task completed successfully' : 'Pending previous step'}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className={styles.apptSummaryBox}>
                    <h4>Booking Summary</h4>
                    <div className={styles.summaryGrid}>
                      <div>
                        <span>Surgery:</span>
                        <strong>{selectedAppt.treatmentName}</strong>
                      </div>
                      <div>
                        <span>Surgeon:</span>
                        <strong>{selectedAppt.doctorName || 'Assigning soon...'}</strong>
                      </div>
                      <div>
                        <span>City:</span>
                        <strong>{selectedAppt.city?.name}</strong>
                      </div>
                      <div>
                        <span>Preferred Slot:</span>
                        <strong>
                          {selectedAppt.preferredDate 
                            ? new Date(selectedAppt.preferredDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
                            : 'To be coordinated'}
                        </strong>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ) : null}
          </div>
        )}
      </main>
    </div>
  );
}
