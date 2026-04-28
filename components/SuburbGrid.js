// components/SuburbGrid.js
'use client'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles      from './SuburbGrid.module.css'
import shared      from '../styles/Shared.module.css'
import { stagger, staggerItem } from '../lib/motion'
import content     from '../config/content.config'
import suburbIndex from '../data/suburbs/index.json'

export default function SuburbGrid() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <section className={styles.section} id="suburbs">
      <div className={shared.inner}>
        <motion.div
          ref={ref}
          className={styles.header}
          variants={stagger(0.05)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div className={shared.label} variants={staggerItem}>
            Service Areas
          </motion.div>
          <motion.h2 className={shared.sectionTitle} variants={staggerItem}>
            We cover the<br /><em>whole Gold Coast</em>
          </motion.h2>
          <motion.p className={shared.sectionSub} variants={staggerItem}>
            From Coolangatta to Coomera — if you're on the Gold Coast,
            we've got you covered. Same-day response anywhere in the region.
          </motion.p>
        </motion.div>

        <div className={styles.grid}>
          {suburbIndex.suburbs.map((suburb, i) => (
            <motion.div
              key={suburb.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: Math.min(i * 0.025, 0.4), duration: 0.35 }}
            >
              <Link href={`/${suburb.slug}`} className={styles.suburbLink}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.suburbArrow}>
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
                {suburb.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaText}>Not on the list? Call us — we likely cover your area.</p>
          <a href={`tel:${content.phone}`} className={styles.ctaLink}>Check Coverage</a>
        </div>
      </div>
    </section>
  )
}
