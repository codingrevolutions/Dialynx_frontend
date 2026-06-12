import { api } from '../../lib/api.js';
import TreatmentHubClient from './TreatmentHubClient.jsx';
import styles from './TreatmentIndex.module.css';

export const metadata = {
  title: 'Our Laser & Laparoscopic Surgeries | DIALYNX Care',
  description: 'Explore the full list of medical treatments, day-care laser operations, and laparoscopic repairs performed by expert surgeons at DIALYNX.',
};

export default async function TreatmentIndex() {
  let treatments = [];
  let categories = [];

  try {
    // Fetch all treatments and categories to allow fast client-side filtering
    const treatmentsRes = await api.getTreatments();
    const categoriesRes = await api.getCategories();
    
    treatments = treatmentsRes.data || [];
    categories = categoriesRes.data || [];
  } catch (err) {
    console.error('Failed to load treatments index data:', err);
  }

  return (
    <div className={`container ${styles.section}`}>
      <div className={styles.header}>
        <h1>Surgical Treatments & Procedures</h1>
        <p className="text-muted">DIALYNX offers advanced day-care laser surgeries and laparoscopic procedures for 50+ diseases.</p>
      </div>

      <TreatmentHubClient initialTreatments={treatments} categories={categories} />
    </div>
  );
}
