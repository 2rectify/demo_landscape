// components/Testimonials.js
'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './Testimonials.module.css'
import shared from '../styles/Shared.module.css'
import { stagger, staggerItem, cardReveal } from '../lib/motion'
import content from '../config/content.config'

function Stars({ count }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={styles.star}>★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const headerRef    = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-10% 0px' })

  return (
    <section className={styles.section} id="reviews">
      <div className={shared.inner}>
        <motion.div
          ref={headerRef}
          className={styles.header}
          variants={stagger(0.05)}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
        >
          <motion.div className={shared.label} variants={staggerItem}>Reviews</motion.div>
          <motion.h2 className={shared.sectionTitle} variants={staggerItem}>
            What our customers<br /><em>actually say</em>
          </motion.h2>
        </motion.div>

        <div className={styles.grid}>
          {content.testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ t, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      variants={cardReveal(index)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <Stars count={t.stars} />
      <p className={styles.text}>&ldquo;{t.text}&rdquo;</p>
      <div className={styles.byline}>
        <div className={styles.avatar}>{t.name[0]}</div>
        <div>
          <div className={styles.name}>{t.name}</div>
          <div className={styles.suburb}>{t.suburb}</div>
        </div>
      </div>
    </motion.div>
  )
}
