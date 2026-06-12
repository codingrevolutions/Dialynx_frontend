'use client';

import { useState, useEffect } from 'react';
import { api } from '../../lib/api.js';
import Button from '../ui/Button.jsx';
import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import styles from './AppointmentForm.module.css';

export default function AppointmentForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityId, setCityId] = useState('');
  const [treatment, setTreatment] = useState('');

  const [cities, setCities] = useState([]);
  const [treatments, setTreatments] = useState([]);
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Fetch cities and treatments for form dropdowns
  useEffect(() => {
    async function loadFormData() {
      try {
        const cityRes = await api.getCities();
        const treatRes = await api.getTreatments();
        
        const formattedCities = cityRes.data.map((c) => ({
          value: c.id,
          label: c.name,
        }));
        const formattedTreatments = treatRes.data.map((t) => ({
          value: t.name,
          label: t.name,
        }));

        setCities(formattedCities);
        setTreatments(formattedTreatments);
      } catch (err) {
        console.error('Failed to load form dropdown data', err);
      }
    }
    loadFormData();
  }, []);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Patient name is required';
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
        source: 'homepage_hero',
      });
      setSubmitSuccess(true);
      // Reset form fields
      setName('');
      setPhone('');
      setCityId('');
      setTreatment('');
    } catch (err) {
      console.error(err);
      setErrors({ api: 'Failed to book appointment. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className={styles.successWrapper}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="var(--color-success)">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <h4>Request Submitted!</h4>
        <p>A DIALYNX medical coordinator will call you in 15-30 minutes to confirm your booking.</p>
        <Button variant="outline" size="sm" onClick={() => setSubmitSuccess(false)}>
          Book Another Appointment
        </Button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {errors.api ? <div className={styles.apiError}>{errors.api}</div> : null}

      <Input
        label="Patient Name*"
        id="hero-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        required
      />

      <div className={styles.phoneField}>
        <div className={styles.phonePrefix}>+91</div>
        <Input
          label="Phone Number*"
          id="hero-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          maxLength="10"
          error={errors.phone}
          required
        />
      </div>

      <Select
        label="Select City*"
        placeholder="Choose your city"
        options={cities}
        value={cityId}
        onChange={(val) => setCityId(val)}
        error={errors.cityId}
        searchable={true}
      />

      <Select
        label="Select Treatment*"
        placeholder="Choose medical condition"
        options={treatments}
        value={treatment}
        onChange={(val) => setTreatment(val)}
        error={errors.treatment}
        searchable={true}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className={styles.submitBtn}
        isLoading={isSubmitting}
      >
        Book Free Appointment
      </Button>
    </form>
  );
}
