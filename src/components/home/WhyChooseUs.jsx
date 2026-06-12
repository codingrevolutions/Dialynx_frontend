import Card from '../ui/Card.jsx';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
  const features = [
    {
      title: 'Super Specialized Surgeons',
      description: 'Our surgical team comprises highly experienced experts who utilize advanced laser and laparoscopic instruments.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      )
    },
    {
      title: 'Modern Partner Hospitals',
      description: 'We partner with accredited medical centers and modern multi-specialty hospitals to ensure safety and hygiene.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 21a6 6 0 0 0-12 0"/>
          <circle cx="12" cy="10" r="4"/>
          <path d="M22 21h-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2H2"/>
        </svg>
      )
    },
    {
      title: '100% Cashless & No-Cost EMI',
      description: 'Zero upfront stress. We coordinate with your insurance provider directly or offer customized no-cost EMI options.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      )
    },
    {
      title: 'Dedicated Care Coordinators',
      description: 'From hospital check-in to insurance approvals and free cab pickup/drop-off, your care coordinator handles everything.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      )
    }
  ];

  return (
    <section className="section section-muted">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2>Why Choose DIALYNX?</h2>
          <p className="text-muted">We ensure a seamless, comfortable, and hassle-free healthcare experience.</p>
        </div>

        <div className="grid-cols-4">
          {features.map((feat, index) => (
            <Card key={index} className={styles.featureCard} hover={true}>
              <div className={styles.iconWrapper}>{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
