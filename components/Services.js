// components/Services.js
'use client'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles  from './Services.module.css'
import shared  from '../styles/Shared.module.css'
import { cardReveal, stagger, staggerItem } from '../lib/motion'
import content from '../config/content.config'

const ICONS = {
  leaf: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 4 13V7s7-3 16-3v6a7 7 0 0 1-9 10z"/>
      <path d="M4 7c4 4 8 6 16 4"/>
    </svg>
  ),
  grass: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18"/><path d="M9 8c0-3 2-5 2-5s2 2 2 5"/>
      <path d="M5 12c0-3 2-5 2-5s2 2 2 5"/><path d="M13 12c0-3 2-5 2-5s2 2 2 5"/>
    </svg>
  ),
  scissors: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>
      <line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/>
      <line x1="8.12" y1="8.12" x2="12" y2="12"/>
    </svg>
  ),
  path: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21L21 3"/><path d="M3 3h6v6H3z"/><path d="M15 15h6v6h-6z"/>
    </svg>
  ),
  droplet: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
    </svg>
  ),
  tree: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 14l-5-5-5 5h3v6h4v-6z"/><path d="M20 11l-8-8-8 8h4v9h8v-9z" opacity="0.4"/>
    </svg>
  ),
}

const PHOTO_SERVICES = [
  { src: '/images/work-design.webp', alt: 'Luxury garden design and landscaping' },
  { src: '/images/hero.webp',        alt: 'Professional landscaping ute and tools' },
  { src: '/images/work-lawn.webp',   alt: 'Garden transformation before and after' },
]

export default function Services() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-10% 0px' })

  return (
    <section className={styles.section} id="services">
      <div className={shared.inner}>

        <motion.div
          ref={headerRef}
          className={styles.header}
          variants={stagger(0.05)}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
        >
          <motion.div className={shared.label} variants={staggerItem}>What we do</motion.div>
          <motion.h2 className={`${shared.sectionTitle} ${styles.title}`} variants={staggerItem}>
            Every outdoor space,<br /><em>beautifully handled</em>
          </motion.h2>
          <motion.p className={shared.sectionSub} variants={staggerItem}>
            From a lawn that needs a weekly mow to a full backyard renovation —
            we cover the lot with the same standard of care.
          </motion.p>
        </motion.div>

        {/* Top: 3 photo cards */}
        <div className={styles.photoGrid}>
          {content.services.slice(0, 3).map((service, i) => (
            <PhotoCard key={service.name} service={service} photo={PHOTO_SERVICES[i]} index={i} />
          ))}
        </div>

        {/* Bottom: compact list */}
        <div className={styles.compactGrid}>
          {content.services.slice(3).map((service, i) => (
            <CompactCard key={service.name} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PhotoCard({ service, photo, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <motion.div
      ref={ref}
      className={styles.photoCard}
      variants={cardReveal(index)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 260, damping: 22 } }}
    >
      <div className={styles.photoWrap}>
        <Image src={photo.src} alt={photo.alt} fill sizes="33vw" style={{ objectFit: 'cover' }} />
        <div className={styles.photoOverlay} />
      </div>
      <div className={styles.photoCardContent}>
        <span className={styles.iconWrap}>{ICONS[service.icon]}</span>
        <h3 className={styles.cardName}>{service.name}</h3>
        <p className={styles.cardDesc}>{service.description}</p>
      </div>
    </motion.div>
  )
}

function CompactCard({ service, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <motion.div
      ref={ref}
      className={styles.compactCard}
      variants={cardReveal(index)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ x: 4, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
    >
      <span className={styles.compactIcon}>{ICONS[service.icon]}</span>
      <div>
        <div className={styles.compactName}>{service.name}</div>
        <div className={styles.compactDesc}>{service.description}</div>
      </div>
    </motion.div>
  )
}
