// components/PollenCanvas.js
// Organic floating pollen/seed particles — slow upward drift, gentle sine sway
'use client'
import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 55
const BASE_COLOR = '45, 106, 79'  // --color-primary in rgb

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

function createParticle(canvasWidth, canvasHeight) {
  return {
    x:         randomBetween(0, canvasWidth),
    y:         randomBetween(0, canvasHeight),   // start anywhere on screen
    size:      randomBetween(1.5, 4.5),           // varied sizes
    speed:     randomBetween(0.18, 0.55),         // very slow upward drift
    opacity:   randomBetween(0.04, 0.16),
    sineAmp:   randomBetween(0.6, 2.2),           // horizontal sway
    sineFreq:  randomBetween(0.004, 0.012),       // slow wave
    sinePhase: randomBetween(0, Math.PI * 2),
    // Some particles have a slight cross shape (pollen)
    isPollen:  Math.random() > 0.65,
  }
}

export default function PollenCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let rafId    = null
    let particles = []
    let frame    = 0

    function resize() {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(canvas.width, canvas.height)
      )
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++

      particles.forEach(p => {
        // Drift upward
        p.y -= p.speed

        // Sine horizontal sway
        const sineOffset = Math.sin(frame * p.sineFreq + p.sinePhase) * p.sineAmp
        const x = p.x + sineOffset

        ctx.save()
        ctx.globalAlpha = p.opacity

        if (p.isPollen) {
          // Small cross/star shape — pollen grain
          ctx.strokeStyle = `rgba(${BASE_COLOR}, 1)`
          ctx.lineWidth   = 0.7
          ctx.beginPath()
          ctx.moveTo(x - p.size, p.y)
          ctx.lineTo(x + p.size, p.y)
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(x, p.y - p.size)
          ctx.lineTo(x, p.y + p.size)
          ctx.stroke()
        } else {
          // Simple circle — seed / spore
          ctx.fillStyle = `rgba(${BASE_COLOR}, 1)`
          ctx.beginPath()
          ctx.arc(x, p.y, p.size * 0.5, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()

        // Reset when it exits the top
        if (p.y < -10) {
          p.y      = canvas.height + 10
          p.x      = randomBetween(0, canvas.width)
          p.opacity = randomBetween(0.04, 0.16)
          p.speed  = randomBetween(0.18, 0.55)
        }
      })

      rafId = requestAnimationFrame(draw)
    }

    resize()
    rafId = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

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
