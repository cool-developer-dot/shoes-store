import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom right, #0a0a23, #1a2233, #232b3b)' }}>
      <div style={{ textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>404</h1>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ color: '#d1d5db', marginBottom: '2rem' }}>The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link 
          href="/" 
          style={{ display: 'inline-block', padding: '0.75rem 1.5rem', backgroundColor: '#2563eb', color: 'white', fontWeight: '600', borderRadius: '0.5rem', textDecoration: 'none' }}
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
