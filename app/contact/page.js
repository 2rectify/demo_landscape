// app/contact/page.js
import ContactForm from '../../components/ContactForm'
import shared      from '../../styles/Shared.module.css'
import site        from '../../config/site.config'
import content     from '../../config/content.config'
import styles      from './contact.module.css'

export const metadata = {
  title:       `Contact | ${site.businessName}`,
  description: `Get a free quote or call ${content.phoneDisplay}. ${site.businessName} — licensed electrician ${site.region}.`,
  alternates:  { canonical: `${site.domain}/contact` },
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGrid} />
        <div className={shared.inner}>
          <div className={shared.label}>Get in touch</div>
          <h1 className={styles.title}>Free quote.<br /><span className={styles.accent}>No obligation.</span></h1>
        </div>
      </section>

      {/* Split: form + contact details */}
      <section className={styles.body}>
        <div className={shared.inner}>
          <div className={styles.layout}>

            <ContactForm heading={false} />

            <aside className={styles.aside}>
              <div className={styles.asideCard}>
                <div className={styles.asideTitle}>Prefer to call?</div>
                <a href={`tel:${content.phone}`} className={styles.bigPhone}>
                  {content.phoneDisplay}
                </a>
                <p className={styles.asideSub}>We answer 7 days a week and are available 24/7 for emergencies.</p>
              </div>

              <div className={styles.asideCard}>
                <div className={styles.asideTitle}>Email us</div>
                <a href={`mailto:${content.email}`} className={styles.asideLink}>
                  {content.email}
                </a>
              </div>

              <div className={styles.asideCard}>
                <div className={styles.asideTitle}>Trading hours</div>
                <div className={styles.hours}>
                  <div className={styles.hoursRow}><span>Mon – Fri</span><span>{content.hours.weekdays}</span></div>
                  <div className={styles.hoursRow}><span>Saturday</span><span>{content.hours.saturday}</span></div>
                  <div className={styles.hoursRow}><span>Sunday</span><span>{content.hours.sunday}</span></div>
                  <div className={styles.hoursEmergency}>{content.hours.emergency}</div>
                </div>
              </div>

              <div className={styles.asideCard}>
                <div className={styles.asideTitle}>Service area</div>
                <p className={styles.asideSub}>All Gold Coast suburbs — {site.region}, {site.state}.</p>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </>
  )
}
