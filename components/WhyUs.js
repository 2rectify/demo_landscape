// components/WhyUs.js
// Uses GROWING COUNTER animation instead of numberPop — completely different feel
'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import styles from './WhyUs.module.css'
import shared from '../styles/Shared.module.css'
import { fadeUp, stagger, staggerItem, drawLine } from '../lib/motion'
import content from '../config/content.config'
import site    from '../config/site.config'

// Animated counter — counts up from 0 to target when in view
function AnimatedCounter({ value, suffix, duration = 1800 }) {
  const [display, setDisplay] = useState(0)
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-10% 0px' })
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const start     = performance.now()
    const isSpecial = suffix === '★' || value <= 12 // don't count decimal-style

    function tick(now) {
      const elapsed  = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4)
      setDisplay(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, value, duration, suffix])

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  )
}

function Step({ reason, delay }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <div ref={ref} className={styles.step}>
      {/* Leaf bullet instead of number pop */}
      <motion.div
        className={styles.stepLeaf}
        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
        animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ type: 'spring', stiffness: 220, damping: 16, delay }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 4 13V7s7-3 16-3v6a7 7 0 0 1-9 10z"/>
          <path d="M4 7c4 4 8 6 16 4"/>
        </svg>
        <span>{reason.num}</span>
      </motion.div>

      <div className={styles.stepBody}>
        <motion.div
          className={styles.stepLine}
          variants={drawLine}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ delay: delay + 0.1 }}
        />
        <motion.div
          className={styles.stepTitle}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ delay: delay + 0.18 }}
        >
          {reason.title}
        </motion.div>
        <motion.p
          className={styles.stepText}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ delay: delay + 0.24 }}
        >
          {reason.body}
        </motion.p>
      </div>
    </div>
  )
}

export default function WhyUs() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <section className={styles.section} id="why-us">
      <div className={shared.inner}>
        <div className={styles.layout}>

          {/* Left: heading + steps */}
          <div>
            <motion.div
              variants={stagger(0.05)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              ref={ref}
              className={styles.header}
            >
              <motion.div className={shared.label} variants={staggerItem}>
                Why {site.businessName}
              </motion.div>
              <motion.h2 className={shared.sectionTitle} variants={staggerItem}>
                Gardens done<br /><em>the right way</em>
              </motion.h2>
              <motion.p className={shared.sectionSub} variants={staggerItem}>
                We built this business on honest quotes, skilled crews and results you&apos;ll
                still be proud of in five years.
              </motion.p>
            </motion.div>

            <div className={styles.steps}>
              {content.whyUs.map((r, i) => (
                <Step key={r.num} reason={r} delay={i * 0.08} />
              ))}
            </div>
          </div>

          {/* Right: animated counters + CTA */}
          <div className={styles.right}>
            <div className={styles.countersGrid}>
              {content.stats.map((s) => (
                <div key={s.label} className={styles.counterCard}>
                  <div className={styles.counterValue}>
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className={styles.counterLabel}>{s.label}</div>
                  {/* Growth bar that fills on scroll */}
                  <GrowthBar />
                </div>
              ))}
            </div>

            <div className={styles.badgeList}>
              {content.badges.map(b => (
                <div key={b} className={styles.badge}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)', flexShrink: 0 }}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {b}
                </div>
              ))}
            </div>

            <motion.a
              href={`tel:${content.phone}`}
              className={styles.cta}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
              </svg>
              Call {content.phoneDisplay}
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Thin bar that fills like a plant growing
function GrowthBar() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <div ref={ref} className={styles.growthTrack}>
      <motion.div
        className={styles.growthFill}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        style={{ originX: '0%' }}
      />
    </div>
  )
}
