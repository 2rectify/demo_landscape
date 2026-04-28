// components/ContactForm.js
'use client'
import { useState } from 'react'
import styles  from './ContactForm.module.css'
import shared  from '../styles/Shared.module.css'
import content from '../config/content.config'

export default function ContactForm({ heading = true }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', suburb: '' })

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(content.formEndpoint, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className={styles.success}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)' }}>
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <div className={styles.successTitle}>Message received</div>
        <p className={styles.successSub}>We&apos;ll be in touch within the hour. For emergencies, call directly.</p>
      </div>
    )
  }

  return (
    <div className={styles.wrap} id="contact">
      {heading && (
        <div className={styles.header}>
          <div className={shared.label}>Get in touch</div>
          <h2 className={shared.sectionTitle}>
            Request a<br /><em>free quote</em>
          </h2>
          <p className={shared.sectionSub}>
            Fill in what you need and we&apos;ll get back to you fast.
            Prefer to call? <a href={`tel:${content.phone}`} style={{ color: 'var(--color-primary)' }}>{content.phoneDisplay}</a>
          </p>
        </div>
      )}

      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.row}>
          <Field label="Your name" name="name" value={form.name} onChange={onChange} required placeholder="John Smith" />
          <Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={onChange} required placeholder="04XX XXX XXX" />
        </div>
        <div className={styles.row}>
          <Field label="Email address" name="email" type="email" value={form.email} onChange={onChange} placeholder="john@example.com" />
          <Field label="Suburb" name="suburb" value={form.suburb} onChange={onChange} placeholder="Southport" />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>What do you need?</label>
          <textarea
            name="message"
            className={styles.textarea}
            value={form.message}
            onChange={onChange}
            placeholder="Briefly describe the job — e.g. 'switchboard upgrade', 'install 10 downlights', '24hr emergency — no power'"
            rows={4}
          />
        </div>

        <button type="submit" className={styles.submit} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
          {status !== 'sending' && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          )}
        </button>

        {status === 'error' && (
          <p className={styles.error}>Something went wrong. Please call us directly.</p>
        )}
      </form>
    </div>
  )
}

function Field({ label, name, type = 'text', value, onChange, required, placeholder }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}{required && <span className={styles.req}>*</span>}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  )
}
