// app/admin/page.js
// ── Admin dashboard — password protected content editor ──────────────────
// On save: commits updated content.config.js to GitHub → triggers Vercel redeploy.
// Setup: set ADMIN_PIN, GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO in Vercel env vars.
'use client'
import { useState, useEffect } from 'react'
import styles from './admin.module.css'

const SECTIONS = ['contact', 'hours', 'services', 'testimonials', 'faq', 'badges', 'offer']

export default function AdminPage() {
  const [pin,      setPin]      = useState('')
  const [authed,   setAuthed]   = useState(false)
  const [content,  setContent]  = useState(null)
  const [section,  setSection]  = useState('contact')
  const [status,   setStatus]   = useState('idle')
  const [message,  setMessage]  = useState('')
  const [loading,  setLoading]  = useState(false)

  // Load current content.config after auth
  useEffect(() => {
    if (!authed) return
    fetch('/api/admin/load')
      .then(r => r.json())
      .then(d => { if (d.content) setContent(d.content) })
      .catch(() => setMessage('Failed to load content'))
  }, [authed])

  const checkPin = async () => {
    const res = await fetch('/api/admin/check-pin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    })
    if (res.ok) {
      setAuthed(true)
    } else {
      setMessage('Incorrect PIN')
    }
  }

  const save = async () => {
    setLoading(true)
    setMessage('')
    try {
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, content }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('saved')
        setMessage('Committed to GitHub. Your site is rebuilding now — changes will be live in about 60 seconds. Don\'t refresh this page yet.')
      } else {
        setMessage(data.error || 'Save failed. Check your GitHub settings in Vercel.')
      }
    } catch (e) {
      setMessage('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const update = (path, value) => {
    setContent(prev => setDeep({ ...prev }, path, value))
  }

  if (!authed) {
    return (
      <div className={styles.lockScreen}>
        <div className={styles.lockCard}>
          <div className={styles.lockIcon}>⚡</div>
          <h1 className={styles.lockTitle}>Admin Dashboard</h1>
          <p className={styles.lockSub}>Enter your PIN to manage site content</p>
          <input
            type="password"
            className={styles.pinInput}
            placeholder="Enter PIN"
            value={pin}
            onChange={e => setPin(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && checkPin()}
            autoFocus
          />
          <button className={styles.pinBtn} onClick={checkPin}>
            Unlock
          </button>
          {message && <div className={styles.errorMsg}>{message}</div>}
        </div>
      </div>
    )
  }

  if (!content) {
    return <div className={styles.loading}>Loading content…</div>
  }

  return (
    <div className={styles.dashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTitle}>⚡ Admin</div>
        {SECTIONS.map(s => (
          <button
            key={s}
            className={`${styles.sidebarItem} ${section === s ? styles.sidebarItemActive : ''}`}
            onClick={() => setSection(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
        <div className={styles.sidebarDivider} />
        <button
          className={styles.saveBtn}
          onClick={save}
          disabled={loading}
        >
          {loading ? 'Saving…' : 'Save & Deploy'}
        </button>
        {message && (
          <div className={`${styles.statusMsg} ${status === 'saved' ? styles.statusOk : styles.statusErr}`}>
            {message}
          </div>
        )}
      </aside>

      {/* Main panel */}
      <main className={styles.panel}>
        {section === 'contact' && <ContactSection content={content} update={update} />}
        {section === 'hours'   && <HoursSection   content={content} update={update} />}
        {section === 'services'    && <ServicesSection    content={content} update={update} />}
        {section === 'testimonials'&& <TestimonialsSection content={content} update={update} />}
        {section === 'faq'         && <FaqSection         content={content} update={update} />}
        {section === 'badges'      && <BadgesSection      content={content} update={update} />}
        {section === 'offer'       && <OfferSection       content={content} update={update} />}
      </main>
    </div>
  )
}

// ── Section components ────────────────────────────────────────────────────

function ContactSection({ content: c, update }) {
  return (
    <Section title="Contact Details">
      <Field label="Phone"  value={c.phone}        onChange={v => update(['phone'], v)} />
      <Field label="Phone Display" value={c.phoneDisplay} onChange={v => update(['phoneDisplay'], v)} helper="What's shown on the site (same as phone)" />
      <Field label="Email"  value={c.email}        onChange={v => update(['email'], v)} />
      <Field label="ABN"    value={c.abn}          onChange={v => update(['abn'], v)} />
      <Field label="Address" value={c.address}     onChange={v => update(['address'], v)} />
      <Field label="Form Endpoint (Formspree)" value={c.formEndpoint} onChange={v => update(['formEndpoint'], v)} helper="From formspree.io — e.g. https://formspree.io/f/XXXXXXX" />
    </Section>
  )
}

function HoursSection({ content: c, update }) {
  return (
    <Section title="Trading Hours">
      <Field label="Weekdays"  value={c.hours.weekdays}  onChange={v => update(['hours','weekdays'], v)} />
      <Field label="Saturday"  value={c.hours.saturday}  onChange={v => update(['hours','saturday'], v)} />
      <Field label="Sunday"    value={c.hours.sunday}    onChange={v => update(['hours','sunday'], v)} />
      <Field label="Emergency note (shown in footer)" value={c.hours.emergency} onChange={v => update(['hours','emergency'], v)} />
    </Section>
  )
}

function ServicesSection({ content: c, update }) {
  return (
    <Section title="Services">
      <p className={styles.hint}>Edit existing services. Keep name, icon and description consistent.</p>
      {c.services.map((s, i) => (
        <div key={i} className={styles.listCard}>
          <div className={styles.listCardNum}>{i + 1}</div>
          <div className={styles.listCardFields}>
            <Field label="Name"        value={s.name}        onChange={v => { const arr = [...c.services]; arr[i] = { ...arr[i], name: v }; update(['services'], arr) }} />
            <Field label="Description" value={s.description} onChange={v => { const arr = [...c.services]; arr[i] = { ...arr[i], description: v }; update(['services'], arr) }} textarea />
            <Field label="Price (optional, e.g. 'From $180')" value={s.priceFrom || ''} onChange={v => { const arr = [...c.services]; arr[i] = { ...arr[i], priceFrom: v || null }; update(['services'], arr) }} />
          </div>
        </div>
      ))}
    </Section>
  )
}

function TestimonialsSection({ content: c, update }) {
  return (
    <Section title="Testimonials">
      {c.testimonials.map((t, i) => (
        <div key={i} className={styles.listCard}>
          <div className={styles.listCardNum}>{i + 1}</div>
          <div className={styles.listCardFields}>
            <Field label="Name"   value={t.name}   onChange={v => { const arr = [...c.testimonials]; arr[i] = { ...arr[i], name: v }; update(['testimonials'], arr) }} />
            <Field label="Suburb" value={t.suburb} onChange={v => { const arr = [...c.testimonials]; arr[i] = { ...arr[i], suburb: v }; update(['testimonials'], arr) }} />
            <Field label="Review" value={t.text}   onChange={v => { const arr = [...c.testimonials]; arr[i] = { ...arr[i], text: v }; update(['testimonials'], arr) }} textarea />
          </div>
        </div>
      ))}
    </Section>
  )
}

function FaqSection({ content: c, update }) {
  return (
    <Section title="FAQ">
      {c.faq.map((f, i) => (
        <div key={i} className={styles.listCard}>
          <div className={styles.listCardNum}>{i + 1}</div>
          <div className={styles.listCardFields}>
            <Field label="Question" value={f.q} onChange={v => { const arr = [...c.faq]; arr[i] = { ...arr[i], q: v }; update(['faq'], arr) }} />
            <Field label="Answer"   value={f.a} onChange={v => { const arr = [...c.faq]; arr[i] = { ...arr[i], a: v }; update(['faq'], arr) }} textarea />
          </div>
        </div>
      ))}
    </Section>
  )
}

function BadgesSection({ content: c, update }) {
  return (
    <Section title="Trust Badges" helper="Short labels shown in hero, footer, and suburb pages">
      {c.badges.map((b, i) => (
        <Field
          key={i}
          label={`Badge ${i + 1}`}
          value={b}
          onChange={v => { const arr = [...c.badges]; arr[i] = v; update(['badges'], arr) }}
        />
      ))}
    </Section>
  )
}

function OfferSection({ content: c, update }) {
  return (
    <Section title="Special Offer Banner" helper="Appears as a yellow bar at the top of the site. Leave blank to hide it.">
      <Field
        label="Offer text (leave blank to hide)"
        value={c.specialOffer || ''}
        onChange={v => update(['specialOffer'], v || null)}
        placeholder="e.g. Free switchboard inspection with any job this month"
      />
      {c.specialOffer && (
        <div className={styles.offerPreview}>
          Preview: <span style={{ color: '#0A0A0A' }}>{c.specialOffer}</span>
        </div>
      )}
    </Section>
  )
}

// ── UI primitives ─────────────────────────────────────────────────────────

function Section({ title, helper, children }) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>{title}</div>
      {helper && <div className={styles.sectionHelper}>{helper}</div>}
      <div className={styles.sectionBody}>{children}</div>
    </div>
  )
}

function Field({ label, value, onChange, helper, textarea, placeholder }) {
  return (
    <div className={styles.field}>
      <label className={styles.fieldLabel}>{label}</label>
      {helper && <div className={styles.fieldHelper}>{helper}</div>}
      {textarea ? (
        <textarea
          className={styles.textarea}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
        />
      ) : (
        <input
          className={styles.input}
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  )
}

// ── Utility: set a nested path in an object ───────────────────────────────
function setDeep(obj, path, value) {
  if (path.length === 1) {
    obj[path[0]] = value
    return obj
  }
  if (!obj[path[0]]) obj[path[0]] = {}
  obj[path[0]] = setDeep({ ...obj[path[0]] }, path.slice(1), value)
  return obj
}
