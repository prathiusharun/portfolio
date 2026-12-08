import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Hero() {
  return (
    <>
      <nav className="nav">
        <Link href="/" className="brand">
          Prathiush Arun
        </Link>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <Link href="/blog">Blog</Link>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </div>
      </nav>

      <header className="site-header">
      

      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Prathiush Arun · Web developer</p>

          <h1>Fast static websites that turn visitors into customers.</h1>

          <p className="hero-description">
            I design and build fast, conversion-focused static websites for
            small businesses. Live client work, sub-second load times, and code
            you can inspect.
          </p>

          <div className="hero-actions">
            <a
              href="https://cal.com/prathiush-arun-eiew4p/project-consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Book a call
            </a>

            <a href="#contact" className="button button-secondary">
              Get a free 15-min site review
            </a>
          </div>
        </div>
      </div>
      </header>
    </>
  )
}