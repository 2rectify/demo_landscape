// components/Hero.js
'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import styles from './Hero.module.css'
import { lineReveal } from '../lib/motion'
import site    from '../config/site.config'
import content from '../config/content.config'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        {/* ── Left: copy ── */}
        <div className={styles.copy}>
          <motion.div
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className={styles.eyebrowLeaf}>🌿</span>
            Gold Coast &nbsp;·&nbsp; Licensed &amp; Insured
          </motion.div>

          <h1 className={styles.title}>
            <div className={styles.lineClip}>
              <motion.span
                className={styles.line}
                variants={lineReveal(0.2)}
                initial="hidden"
                animate="visible"
              >
                Your garden,
              </motion.span>
            </div>
            <div className={styles.lineClip}>
              <motion.span
                className={`${styles.line} ${styles.lineAccent}`}
                variants={lineReveal(0.38)}
                initial="hidden"
                animate="visible"
              >
                transformed.
              </motion.span>
            </div>
          </h1>

          <motion.p
            className={styles.sub}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {site.tagline}. Lawn care, garden design, turf supply &amp; installation — all done properly.
          </motion.p>

          <motion.div
            className={styles.trust}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.75 }}
          >
            {content.badges.slice(0, 3).map(b => (
              <span key={b} className={styles.trustBadge}>
                <span className={styles.trustDot} />
                {b}
              </span>
            ))}
          </motion.div>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.88, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <a href={`tel:${content.phone}`} className={styles.ctaPrimary}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
              </svg>
              {content.phoneDisplay}
            </a>
            <a href="/contact" className={styles.ctaGhost}>
              Free Quote
            </a>
          </motion.div>
        </div>

        {/* ── Right: photo grid ── */}
        <motion.div
          className={styles.photoSide}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Main large photo */}
          <div className={styles.mainPhoto}>
            <Image
              src="/images/work-design.webp"
              alt="Luxury landscaped garden by Stirpie Landscaping"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
            {/* Green corner accent */}
            <div className={styles.accentTL} />
          </div>

          {/* Two smaller photos stacked */}
          <div className={styles.photoStack}>
            <div className={styles.smallPhoto}>
              <Image
                src="/images/work-trimming.webp"
                alt="Professional hedge trimming"
                fill
                sizes="25vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.smallPhoto}>
              <Image
                src="/images/work-lawn.webp"
                alt="Before and after garden transformation"
                fill
                sizes="25vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Floating quick-stat card */}
          <motion.div
            className={styles.floatCard}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.05 }}
          >
            <span className={styles.floatIcon}>🌱</span>
            <div>
              <div className={styles.floatNum}>350+</div>
              <div className={styles.floatLabel}>Projects completed</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <div className={styles.scrollLine} />
      </motion.div>
    </section>
  )
}
