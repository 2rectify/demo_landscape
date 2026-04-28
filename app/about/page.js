// app/about/page.js
import Image   from 'next/image'
import Link    from 'next/link'
import shared  from '../../styles/Shared.module.css'
import site    from '../../config/site.config'
import content from '../../config/content.config'
import styles  from './about.module.css'

export const metadata = {
  title:       `About | ${site.businessName}`,
  description: `Learn about ${site.businessName} — licensed electrician serving ${site.region}. ${site.tagline}.`,
  alternates:  { canonical: `${site.domain}/about` },
}

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroGrid} />
        <div className={shared.inner}>
          <div className={shared.label}>About us</div>
          <h1 className={styles.title}>
            Built on<br /><span className={styles.accent}>doing it right.</span>
          </h1>
        </div>
      </section>

      <section className={styles.body}>
        <div className={shared.inner}>
          <div className={styles.layout}>

            <div className={styles.photoCol}>
              <div className={styles.photoFrame}>
                <Image
                  src="/images/hero.webp"
                  alt={`${site.businessName} — Gold Coast electrician`}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
                <div className={styles.photoAccentTL} />
                <div className={styles.photoAccentBR} />
              </div>
            </div>

            <div className={styles.copyCol}>
              <p className={styles.lead}>
                {site.businessName} is a Gold Coast electrical contractor built around one idea:
                show up on time, price it honestly, and leave the job cleaner than you found it.
              </p>

              <p className={styles.body2}>
                We work with homeowners, landlords, builders and small businesses across
                the entire Gold Coast. From a tripped safety switch at 10pm to a full
                switchboard upgrade on a commercial premises — we handle it all with the
                same care and the same transparent pricing.
              </p>

              <p className={styles.body2}>
                Every job is quoted upfront, every circuit is tested before we leave,
                and every customer gets a straight answer about what needs doing and what doesn&apos;t.
                No upselling, no surprises on the invoice.
              </p>

              <div className={styles.badgeRow}>
                {content.badges.map(b => (
                  <span key={b} className={styles.badge}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)', flexShrink: 0 }}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {b}
                  </span>
                ))}
              </div>

              <div className={styles.ctaRow}>
                <a href={`tel:${content.phone}`} className={styles.ctaPrimary}>
                  {content.phoneDisplay}
                </a>
                <Link href="/contact" className={styles.ctaGhost}>
                  Get a quote
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Work photos strip */}
      <section className={styles.photos}>
        <div className={shared.inner}>
          <div className={shared.label}>Our work</div>
          <div className={styles.photoStrip}>
            {[
              { src: '/images/work-outdoor.webp',    alt: 'Outdoor switchboard work' },
              { src: '/images/work-lighting.webp',   alt: 'Interior lighting installation' },
              { src: '/images/work-switchboard.webp',alt: 'Switchboard wiring' },
            ].map(p => (
              <div key={p.src} className={styles.stripItem}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
