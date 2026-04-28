// components/FaqAccordion.js
'use client'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import styles from './FaqAccordion.module.css'
import shared from '../styles/Shared.module.css'
import { stagger, staggerItem } from '../lib/motion'
import content from '../config/content.config'
import site    from '../config/site.config'

export default function FaqAccordion() {
  const [open, setOpen] = useState(null)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <section className={styles.section} id="faq">
      <div className={shared.inner}>
        <div className={styles.layout}>

          <motion.div
            ref={ref}
            className={styles.header}
            variants={stagger(0.05)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div className={shared.label} variants={staggerItem}>
              FAQ
            </motion.div>
            <motion.h2 className={shared.sectionTitle} variants={staggerItem}>
              Common<br /><em>questions</em>
            </motion.h2>
            <motion.p className={shared.sectionSub} variants={staggerItem}>
              Still have questions? Call us — we&apos;re happy to chat through any job.
            </motion.p>
            <motion.a
              href={`tel:${content.phone}`}
              className={styles.cta}
              variants={staggerItem}
            >
              {content.phoneDisplay}
            </motion.a>
          </motion.div>

          <div className={styles.items}>
            {content.faq.map((item, i) => (
              <FaqItem
                key={i}
                item={item}
                index={i}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
                inView={inView}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

function FaqItem({ item, index, isOpen, onToggle, inView }) {
  return (
    <motion.div
      className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <button className={styles.question} onClick={onToggle}>
        <span>{item.q}</span>
        <motion.div
          className={styles.icon}
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className={styles.answer}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className={styles.answerInner}>{item.a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
