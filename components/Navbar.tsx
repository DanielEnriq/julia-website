import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="container site-nav" aria-label="Main navigation">
        <Link href="/#about" className="site-name">
          Julia Kim
        </Link>

        <div className="site-nav-links">
          <Link href="/#about">About</Link>
          <Link href="/#portfolio">Portfolio</Link>
          <Link href="/#oag">OAG</Link>

          {/* Resume — external PDF */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>

          <Link href="/#contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
