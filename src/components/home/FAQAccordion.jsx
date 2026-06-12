import JsonLd from '../seo/JsonLd.jsx';
import styles from './FAQAccordion.module.css';

export default function FAQAccordion() {
  const faqs = [
    {
      q: 'Does DIALYNX own hospitals or operate clinics directly?',
      a: 'No, DIALYNX is a medical aggregator and facilitator. We partner with accredited local multi-specialty hospitals and clinics to perform surgeries, utilizing their infrastructure while providing our specialized doctors, coordinators, and full cashless insurance support.'
    },
    {
      q: 'Are all surgeries done under cashless insurance schemes?',
      a: 'Yes, we support most major corporate and private health insurance schemes in India. Our dedicated care coordinators handle all pre-authorizations and paperwork directly with TPA providers, ensuring 100% cashless treatment whenever applicable.'
    },
    {
      q: 'How does the free cab pickup and drop service work?',
      a: 'On the day of your surgery, we coordinate a free sanitised cab pickup from your home to the partner hospital, and a drop back home post-discharge. This service is completely free and handled by your dedicated coordinator.'
    },
    {
      q: 'Can I get post-surgery follow-up consultations?',
      a: 'Absolutely. We offer free post-surgery consultation follow-ups with your operating surgeon for up to 30 days to track your healing progress.'
    }
  ];

  // Construct FAQPage JSON-LD schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <JsonLd schema={schema} />
      <section className="section section-muted">
        <div className={`container ${styles.container}`}>
          <div className={styles.sectionHeader}>
            <h2>Frequently Asked Questions</h2>
            <p className="text-muted">Find quick answers to common queries regarding surgical care, cashless insurance, and coordinator services.</p>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <details key={index} className={styles.details}>
                <summary className={styles.summary}>
                  <span>{faq.q}</span>
                  <svg className={styles.arrow} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className={styles.content}>
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
