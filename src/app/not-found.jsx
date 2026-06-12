import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '70vh',
      textAlign: 'center',
      padding: '2rem',
      backgroundColor: 'var(--color-bg-muted)'
    }}>
      <h1 style={{ fontSize: '5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ fontSize: '2rem', color: 'var(--color-text-main)', marginBottom: '1.5rem' }}>Page Not Found</h2>
      <p style={{ maxWidth: '600px', color: 'var(--color-text-muted)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. 
        Explore our popular treatments below to find what you need.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
        <Link href="/treatment/piles" style={btnStyle}>
          Piles Laser Surgery
        </Link>
        <Link href="/treatment/kidney-stones" style={btnStyle}>
          Kidney Stones
        </Link>
        <Link href="/treatment/hernia" style={btnStyle}>
          Hernia Surgery
        </Link>
        <Link href="/treatment/cataract" style={btnStyle}>
          Cataract Surgery
        </Link>
      </div>

      <Link href="/" style={{
        backgroundColor: 'var(--color-accent)',
        color: '#FFF',
        padding: '0.75rem 2rem',
        borderRadius: '8px',
        fontWeight: 'bold',
        fontSize: '1rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s'
      }}>
        Go Back Home
      </Link>
    </div>
  );
}

const btnStyle = {
  backgroundColor: '#FFF',
  border: '1px solid #CBD5E1',
  color: 'var(--color-primary-light)',
  padding: '0.5rem 1.25rem',
  borderRadius: '20px',
  fontSize: '0.9rem',
  fontWeight: '500',
  transition: 'border-color 0.2s, color 0.2s'
};
