// components/Layout.js
'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import styles from './Layout.module.css'
import site    from '../config/site.config'
import content from '../config/content.config'

export default function Layout({ children }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Special offer banner ── */}
      {content.specialOffer && (
        <div className={styles.banner}>
          <span className={styles.bannerDot} />
          {content.specialOffer}
        </div>
      )}

      {/* ── Navigation ── */}
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoMark}>🌿</span>
            <span className={styles.logoText}>{site.businessName}</span>
          </Link>

          <ul className={styles.navLinks}>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#why-us">About</Link></li>
            <li><Link href="/#suburbs">Areas</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li>
              <a href={`tel:${content.phone}`} className={styles.navCta}>
                {content.phoneDisplay}
              </a>
            </li>
          </ul>

          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <Link href="/#services" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link href="/#why-us"   onClick={() => setMenuOpen(false)}>About</Link>
        <Link href="/#suburbs"  onClick={() => setMenuOpen(false)}>Areas</Link>
        <Link href="/#faq"      onClick={() => setMenuOpen(false)}>FAQ</Link>
        <Link href="/contact"   onClick={() => setMenuOpen(false)}>Contact</Link>
        <a href={`tel:${content.phone}`} className={styles.mobileCtaLink}>
          Call {content.phoneDisplay}
        </a>
      </div>

      {/* ── Main content ── */}
      <main className={styles.main}>{children}</main>

      {/* ── Sticky mobile CTA ── */}
      <div className={styles.stickyBar}>
        <a href={`tel:${content.phone}`} className={styles.stickyCall}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
          </svg>
          Call Now
        </a>
        <Link href="/contact" className={styles.stickyQuote}>Free Quote</Link>
      </div>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <div className={styles.footerLogo}>
                <span className={styles.logoMark}>🌿</span>
                <span className={styles.logoText}>{site.businessName}</span>
              </div>
              <p className={styles.footerTagline}>{site.tagline}</p>
              <div className={styles.footerBadges}>
                {content.badges.map(b => (
                  <span key={b} className={styles.footerBadge}>{b}</span>
                ))}
              </div>
            </div>

            <div className={styles.footerCol}>
              <div className={styles.footerColTitle}>Services</div>
              {content.services.slice(0, 4).map(s => (
                <Link key={s.name} href="/#services" className={styles.footerLink}>
                  {s.name}
                </Link>
              ))}
            </div>

            <div className={styles.footerCol}>
              <div className={styles.footerColTitle}>Company</div>
              <Link href="/about"   className={styles.footerLink}>About Us</Link>
              <Link href="/#faq"    className={styles.footerLink}>FAQ</Link>
              <Link href="/contact" className={styles.footerLink}>Contact</Link>
            </div>

            <div className={styles.footerCol}>
              <div className={styles.footerColTitle}>Contact</div>
              <a href={`tel:${content.phone}`} className={styles.footerLink}>
                {content.phoneDisplay}
              </a>
              <a href={`mailto:${content.email}`} className={styles.footerLink}>
                {content.email}
              </a>
              <div className={styles.footerHours}>
                <div>{content.hours.weekdays} weekdays</div>
                <div>{content.hours.saturday} Saturday</div>
                <div className={styles.emergency}>{content.hours.emergency}</div>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>© {new Date().getFullYear()} {site.businessName}. ABN {content.abn}. {site.location}.</span>
            <span>Licensed landscaping contractor QLD.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
