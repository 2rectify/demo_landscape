// lib/motion.js
// Shared animation variants — import into any page or component.
// All durations reference --motion-speed from skin.config.js conceptually;
// for Framer Motion we use the numeric values that match the Voltage skin.
// Copied verbatim from EC-Core — do not rewrite.

const ease   = [0.25, 0.46, 0.45, 0.94]
const easeIn = [0.55, 0, 1, 0.45]

// ── Fade up — general reveal
export const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease } },
}

// ── Fade in — no movement
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease } },
}

// ── Stagger container — wraps lists of staggerItem children
export const stagger = (delay = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: delay } },
})

// ── Stagger item — child of stagger container
export const staggerItem = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.46, ease } },
}

// ── Hero line reveal — slide up from clip (editorial text reveal)
export const lineReveal = (delay = 0) => ({
  hidden:  { y: '108%' },
  visible: { y: 0, transition: { duration: 0.72, ease, delay } },
})

// ── Draw line — horizontal rule that scales in from left
export const drawLine = {
  hidden:  { scaleX: 0, originX: '0%' },
  visible: { scaleX: 1, transition: { duration: 0.65, ease } },
}

// ── Number pop — spring bounce for step numbers / stats
export const numberPop = (delay = 0) => ({
  hidden:  { opacity: 0, scale: 0.4, y: 12 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 18, delay },
  },
})

// ── Card reveal — staggered cards
export const cardReveal = (i = 0) => ({
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: i * 0.1 } },
})

// ── Page transition — enter/exit for AnimatePresence
export const pageTransition = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.22, ease: easeIn } },
}
