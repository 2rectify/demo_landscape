// components/CanvasBackground.js
// Adapted from EC-Core CityRain.js — same canvas API, same RAF approach.
// Parameterised by skin.effect.canvas — renders different particle styles.
// Particle colour always derived from --color-primary so it matches any skin.
// 'sparks'  → fast short streaks at near-random angles, electric feel
// 'rain'    → fine diagonal drops with sine wave drift (EC-Core original)
// 'dust'    → slow floating particles, gentle drift
// 'pollen'  → very slow, slightly larger, organic float
// 'none'    → no canvas
'use client'
import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 100
// Matches --color-primary in the Voltage skin. Injected as CSS var at runtime
// so we read it from the document — falls back to yellow if unavailable.
function getPrimaryRgb() {
  if (typeof window === 'undefined') return '244,208,63'
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-primary').trim()
  // parse hex → r,g,b
  if (raw.startsWith('#')) {
    const hex = raw.slice(1)
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    return `${r},${g},${b}`
  }
  return '244,208,63'
}

function rnd(min, max) { return Math.random() * (max - min) + min }

// ── Spark particle factory ───────────────────────────────────────────────────
function createSpark(w, h) {
  return {
    x:       rnd(0, w),
    y:       rnd(-h, 0),
    length:  rnd(4, 18),
    speed:   rnd(3, 8),
    angle:   rnd(-0.5, 0.5),           // slight random tilt left/right
    opacity: rnd(0.06, 0.22),
  }
}

// ── Rain particle factory (EC-Core original) ─────────────────────────────────
function createDrop(w, h) {
  return {
    x:         rnd(0, w),
    y:         rnd(-h, 0),
    length:    rnd(12, 32),
    speed:     rnd(1.2, 3.2),
    opacity:   rnd(0.04, 0.12),
    sineAmp:   rnd(0.4, 1.4),
    sineFreq:  rnd(0.008, 0.022),
    sinePhase: rnd(0, Math.PI * 2),
  }
}

// ── Dust / pollen particle factory ───────────────────────────────────────────
function createDust(w, h, large = false) {
  return {
    x:      rnd(0, w),
    y:      rnd(0, h),
    r:      large ? rnd(1.5, 3.5) : rnd(0.6, 1.8),
    vx:     rnd(-0.3, 0.3),
    vy:     rnd(-0.15, -0.05),
    opacity: rnd(0.03, 0.10),
  }
}

export default function CanvasBackground({ style = 'sparks' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (style === 'none') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let   rafId  = null
    let   particles = []
    let   frame  = 0
    const rgb    = getPrimaryRgb()

    function resize() {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      if (style === 'sparks') {
        particles = Array.from({ length: PARTICLE_COUNT }, () => createSpark(canvas.width, canvas.height))
      } else if (style === 'rain') {
        particles = Array.from({ length: PARTICLE_COUNT }, () => createDrop(canvas.width, canvas.height))
      } else {
        particles = Array.from({ length: PARTICLE_COUNT }, () => createDust(canvas.width, canvas.height, style === 'pollen'))
      }
    }

    function drawSparks() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.y += p.speed
        const dx = Math.sin(p.angle) * p.length
        const dy = Math.cos(p.angle) * p.length
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x + dx, p.y + dy)
        ctx.strokeStyle = `rgba(${rgb},${p.opacity})`
        ctx.lineWidth   = 0.9
        ctx.stroke()
        if (p.y > canvas.height + p.length) {
          p.y      = rnd(-80, -10)
          p.x      = rnd(0, canvas.width)
          p.opacity = rnd(0.06, 0.22)
          p.speed  = rnd(3, 8)
          p.angle  = rnd(-0.5, 0.5)
        }
      })
    }

    function drawRain() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++
      particles.forEach(p => {
        p.y += p.speed
        const sineOffset = Math.sin(frame * p.sineFreq + p.sinePhase) * p.sineAmp
        const x    = p.x + sineOffset
        const angle = Math.atan2(p.speed, sineOffset * p.sineFreq * p.sineAmp)
        const dx   = Math.sin(angle) * p.length * 0.15
        const dy   = Math.cos(angle) * p.length
        ctx.beginPath()
        ctx.moveTo(x, p.y)
        ctx.lineTo(x + dx, p.y + dy)
        ctx.strokeStyle = `rgba(${rgb},${p.opacity})`
        ctx.lineWidth   = 0.8
        ctx.stroke()
        if (p.y > canvas.height + p.length) {
          p.y = rnd(-80, -10); p.x = rnd(0, canvas.width)
          p.opacity = rnd(0.04, 0.12); p.speed = rnd(1.2, 3.2)
        }
      })
    }

    function drawDust() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb},${p.opacity})`
        ctx.fill()
        if (p.y < -10) { p.y = canvas.height + 10; p.x = rnd(0, canvas.width) }
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
      })
    }

    function draw() {
      if (style === 'sparks')       drawSparks()
      else if (style === 'rain')    drawRain()
      else                          drawDust()
      rafId = requestAnimationFrame(draw)
    }

    resize()
    rafId = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [style])

  if (style === 'none') return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'fixed',
        top:           0,
        left:          0,
        width:         '100%',
        height:        '100%',
        pointerEvents: 'none',
        zIndex:        1,
      }}
      aria-hidden="true"
    />
  )
}
