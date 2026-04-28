// components/ChapterDivider.js
// The sweeping line animation from EC-Core — now in forest green
'use client'
import { motion } from 'framer-motion'
import shared from '../styles/Shared.module.css'

export default function ChapterDivider() {
  return (
    <div className={shared.chapterDivider}>
      <div className={shared.chapterDividerInner}>
        <motion.div
          className={shared.chapterLine}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ originX: '0%' }}
        />
      </div>
    </div>
  )
}
