import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Prathiush Arun</p>

      <div className="footer-links">
        <a
          href="https://github.com/prathiusharun"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/prathiusharun/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <Link href="/blog">Writing</Link>
        <a href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS</a>
      </div>
    </footer>
  )
}