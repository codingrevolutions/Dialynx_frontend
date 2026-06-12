import { api } from '../../../lib/api.js';
import JsonLd from '../../../components/seo/JsonLd.jsx';
import Card from '../../../components/ui/Card.jsx';
import Button from '../../../components/ui/Button.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './BlogDetail.module.css';

// Dynamic SEO Metadata for organic crawl visibility
export async function generateMetadata({ params }) {
  const { slug } = params;
  try {
    const res = await api.getBlogBySlug(slug);
    const post = res.data;
    return {
      title: post.metaTitle || `${post.title} | DIALYNX Health Insights`,
      description: post.metaDesc || post.excerpt,
      alternates: {
        canonical: `/blog/${slug}`,
      },
      openGraph: {
        title: post.metaTitle,
        description: post.metaDesc,
        url: `/blog/${slug}`,
      },
    };
  } catch (err) {
    return {
      title: 'Health Article | DIALYNX Medical Blog',
    };
  }
}

export default async function BlogDetail({ params }) {
  const { slug } = params;
  let post;
  
  try {
    const res = await api.getBlogBySlug(slug);
    post = res.data;
  } catch (err) {
    console.error('Failed to load blog details', err);
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Article Not Found</h2>
        <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>The requested article could not be loaded.</p>
        <Link href="/blog">
          <Button variant="primary">Return to Blog</Button>
        </Link>
      </div>
    );
  }

  // Construct Article Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': post.title,
    'description': post.excerpt,
    'image': post.coverImage || 'http://localhost:3000/logo.png',
    'author': {
      '@type': 'Person',
      'name': post.author,
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'DIALYNX',
      'logo': {
        '@type': 'ImageObject',
        'url': 'http://localhost:3000/logo.png'
      }
    },
    'datePublished': post.createdAt,
    'dateModified': post.updatedAt,
  };

  // Determine auto-select surgery based on blog slug
  const guessTreatment = () => {
    if (post.slug.includes('piles')) return 'Laser Piles Treatment';
    if (post.slug.includes('hernia')) return 'Laparoscopic Hernia Repair';
    if (post.slug.includes('kidney')) return 'Laser Kidney Stones Treatment (RIRS/URSL)';
    return '';
  };

  return (
    <>
      <JsonLd schema={articleSchema} />

      <article className={`container ${styles.articleWrapper}`}>
        {/* Left Column: Rich Text Content */}
        <div className={styles.mainContent}>
          <div className={styles.metaRow}>
            <span className={styles.author}>✍️ Written by {post.author}</span>
            <span className={styles.divider}>&bull;</span>
            <span className={styles.date}>
              📅 {new Date(post.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}
            </span>
          </div>

          <h1>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>

          {post.coverImage ? (
            <div className={styles.coverWrapper}>
              <Image 
                src={post.coverImage} 
                alt={post.title} 
                className={styles.coverImage}
                width={800}
                height={400}
                priority
              />
            </div>
          ) : null}

          {/* HTML body rendering */}
          <div 
            className={styles.bodyContent} 
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />

          {/* Author footer box */}
          <div className={styles.authorCard}>
            <div className={styles.authorAvatar}>🧑‍⚕️</div>
            <div>
              <h4>Medical Editorial Panel</h4>
              <p>This article has been authored by the DIALYNX medical review team consisting of certified surgeons to provide verified healthcare guidance.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Sidebar Form */}
        <aside className={styles.sidebar}>
          <div className={styles.stickyWrapper}>
            <Card className={styles.formCard} hover={false}>
              <h3>Consult a Specialist</h3>
              <p className="text-muted">Speak to our medical coordinator in your city for free treatment support.</p>
              
              <BlogBookingForm initialTreatment={guessTreatment()} />
            </Card>
          </div>
        </aside>
      </article>
    </>
  );
}

// Inline Sidebar Booking Helper Component
function BlogBookingForm({ initialTreatment }) {
  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.25rem' }}>
      <input type="text" placeholder="Patient Name*" required style={inputStyle} />
      <input type="tel" placeholder="Mobile Number*" maxLength="10" required style={inputStyle} />
      <input 
        type="text" 
        value={initialTreatment || 'General Consultation'} 
        readOnly 
        style={{ ...inputStyle, backgroundColor: '#FAFAFA', color: '#666' }} 
      />
      <Button variant="primary" size="md" style={{ width: '100%', marginTop: '0.5rem' }}>
        Request Free Callback
      </Button>
    </form>
  );
}

const inputStyle = {
  height: '2.5rem',
  padding: '0 0.75rem',
  borderRadius: '6px',
  border: '1px solid #CBD5E1',
  fontSize: '0.875rem',
  width: '100%',
  outline: 'none',
  fontFamily: 'inherit'
};
