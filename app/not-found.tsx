import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="site-shell" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      padding: '4rem 1.5rem',
      textAlign: 'center',
      gap: '1.5rem',
    }}>
      <h1 style={{
        fontFamily: 'var(--font-fraunces), serif',
        fontSize: 'var(--text-3xl)',
        lineHeight: 'var(--leading-tight)',
        margin: 0,
      }}>
        Page not found
      </h1>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: '50ch' }}>
        The page you are looking for does not exist. You can head back to the
        homepage or take a look at my work.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="button button-primary">Back to home</Link>
        <Link href="/#work" className="button button-secondary">See the work</Link>
      </div>
    </main>
  )
}
