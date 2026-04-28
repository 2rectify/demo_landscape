// app/[suburb]/page.js
// Dynamic suburb landing pages — pre-rendered at build time.
// Each page has unique title, meta description, h1, intro, and LocalBusiness JSON-LD.
import { notFound } from 'next/navigation'
import suburbIndex   from '../../data/suburbs/index.json'
import site          from '../../config/site.config'
import content       from '../../config/content.config'
import ContactForm   from '../../components/ContactForm'
import shared        from '../../styles/Shared.module.css'
import styles        from './suburb.module.css'
import Link          from 'next/link'

// ── Pre-render all suburbs at build time ────────────────────────────────
export async function generateStaticParams() {
  return suburbIndex.suburbs.map(s => ({ suburb: s.slug }))
}

// ── Unique meta per suburb ────────────────────────────────────────────────
export async function generateMetadata({ params }) {
  let data
  try {
    data = (await import(`../../data/suburbs/${params.suburb}.json`)).default
  } catch {
    return { title: 'Not found' }
  }
  return {
    title:       data.metaTitle,
    description: data.metaDescription,
    alternates:  { canonical: `${site.domain}/${params.suburb}` },
    openGraph: {
      title:       data.metaTitle,
      description: data.metaDescription,
      url:         `${site.domain}/${params.suburb}`,
      locale:      'en_AU',
    },
  }
}

// ── Suburb page ───────────────────────────────────────────────────────────
export default async function SuburbPage({ params }) {
  let data
  try {
    data = (await import(`../../data/suburbs/${params.suburb}.json`)).default
  } catch {
    notFound()
  }

  const schema = {
    '@context':   'https://schema.org',
    '@type':      site.seo.schemaType,
    name:         site.businessName,
    url:          `${site.domain}/${params.suburb}`,
    telephone:    content.phone,
    email:        content.email,
    description:  data.metaDescription,
    areaServed:   { '@type': 'City', name: data.name },
    address: {
      '@type':         'PostalAddress',
      addressLocality: data.name,
      addressRegion:   site.state,
      addressCountry:  site.country,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ── Hero banner ── */}
      <section className={styles.hero}>
        <div className={styles.heroGrid} />
        <div className={shared.inner}>
          <div className={styles.heroContent}>
            <div className={shared.label}>{site.region} &nbsp;·&nbsp; Licensed &amp; Insured</div>
            <h1 className={styles.heroTitle}>{data.headline}</h1>
            <p className={styles.heroSub}>{data.metaDescription}</p>
            <div className={styles.actions}>
              <a href={`tel:${content.phone}`} className={styles.ctaPrimary}>
                Call {content.phoneDisplay}
              </a>
              <a href="#contact" className={styles.ctaGhost}>Free Quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services quick list ── */}
      <section className={styles.services}>
        <div className={shared.inner}>
          <div className={shared.label}>Services in {data.name}</div>
          <h2 className={styles.servicesTitle}>What we do here</h2>
          <div className={styles.servicesList}>
            {content.services.map(s => (
              <div key={s.name} className={styles.serviceItem}>
                <span className={styles.serviceItemName}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className={styles.contactSection} id="contact">
        <div className={shared.inner}>
          <ContactForm />
        </div>
      </section>

      {/* ── About this area (SEO content — below the fold intentionally) ── */}
      <section className={styles.intro}>
        <div className={shared.inner}>
          <div className={styles.introLayout}>
            <div>
              <div className={shared.label}>About this area</div>
              <h2 className={styles.introTitle}>
                Serving {data.name} and surrounds
              </h2>
              <p className={styles.introText}>{data.intro}</p>

              {data.nearbySuburbs?.length > 0 && (
                <div className={styles.nearbyWrap}>
                  <div className={styles.nearbyLabel}>Also covering nearby</div>
                  <div className={styles.nearbyList}>
                    {data.nearbySuburbs.map(s => {
                      const found = suburbIndex.suburbs.find(x => x.name === s)
                      return found ? (
                        <Link key={s} href={`/${found.slug}`} className={styles.nearbyLink}>{s}</Link>
                      ) : (
                        <span key={s} className={styles.nearbyTag}>{s}</span>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Trust card */}
            <div className={styles.trustCard}>
              <div className={styles.trustTitle}>Why local {data.name} residents choose us</div>
              {content.badges.map(b => (
                <div key={b} className={styles.trustItem}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)', flexShrink: 0 }}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {b}
                </div>
              ))}
              <a href={`tel:${content.phone}`} className={styles.trustCta}>
                {content.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
