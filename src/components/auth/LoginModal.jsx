'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import styles from './LoginModal.module.css';

export default function LoginModal() {
  const { isAuthModalOpen, closeLogin, sendOtp, verifyOtp } = useAuth();
  
  const [step, setStep] = useState(1); // 1 = Phone input, 2 = OTP input
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [devOtpHint, setDevOtpHint] = useState(''); // Dev helper
  
  const [resendTimer, setResendTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Resend OTP timer countdown
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Reset modal state on open/close
  useEffect(() => {
    if (!isAuthModalOpen) {
      setStep(1);
      setPhone('');
      setOtp('');
      setError('');
      setDevOtpHint('');
      setSuccess(false);
    }
  }, [isAuthModalOpen]);

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await sendOtp(phone);
      if (res.success) {
        setStep(2);
        setResendTimer(30);
        if (res.devOtp) {
          setDevOtpHint(res.devOtp);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to send verification code. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a valid 6-digit verification code');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await verifyOtp(phone, otp);
      if (res.success) {
        setSuccess(true);
      }
    } catch (err) {
      setError(err.message || 'Verification failed. Incorrect OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setError('');
    setOtp('');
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
      setError(err.message || 'Failed to resend code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isAuthModalOpen}
      onClose={closeLogin}
      title={success ? 'Welcome to DIALYNX' : 'Log In or Sign Up'}
    >
      {success ? (
        <div className={styles.successWrapper}>
          <div className={styles.checkmarkIcon}>
            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3>Authenticated Successfully!</h3>
          <p className="text-muted">You are now logged in. Loading your dashboard...</p>
        </div>
      ) : (
        <div className={styles.authContainer}>
          {error ? <div className={styles.errorBanner}>{error}</div> : null}
          
          <p className={styles.tagline}>
            {step === 1 
              ? 'Enter your mobile number to check booking status and view active prescriptions.'
              : `Enter the 6-digit verification code sent to +91 ${phone}`}
          </p>

          {step === 1 ? (
            <form onSubmit={handlePhoneSubmit} className={styles.form}>
              <div className={styles.inputWrapper}>
                <span className={styles.prefix}>+91</span>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  disabled={loading}
                  autoFocus
                  required
                />
              </div>
              <Button type="submit" variant="primary" size="lg" isLoading={loading} style={{ width: '100%' }}>
                Get OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className={styles.form}>
              <div className={styles.otpInputWrapper}>
                <input
                  type="tel"
                  placeholder="Enter 6-digit code"
                  maxLength="6"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  disabled={loading}
                  className={styles.otpInput}
                  autoFocus
                  required
                />
              </div>

              {devOtpHint ? (
                <div className={styles.devHint}>
                  💡 Dev Mode: Enter <strong>{devOtpHint}</strong>
                </div>
              ) : null}

              <Button type="submit" variant="primary" size="lg" isLoading={loading} style={{ width: '100%' }}>
                Verify & Proceed
              </Button>

              <div className={styles.resendRow}>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resendTimer > 0 || loading}
                  className={resendTimer > 0 ? styles.resendDisabled : styles.resendActive}
                >
                  {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
                </button>
                <button
                  type="button"
                  onClick={() => { setStep(1); setError(''); }}
                  disabled={loading}
                  className={styles.changePhone}
                >
                  Change Number
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </Modal>
  );
}
