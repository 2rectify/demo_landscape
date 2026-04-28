// app/api/admin/check-pin/route.js
import { NextResponse } from 'next/server'

// In-memory brute-force protection.
// Resets on server restart (fine for Vercel — restarts are frequent enough).
// 5 failed attempts → 15-minute lockout.
const LOCKOUT_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60 * 1000

const attempts = { count: 0, lockedUntil: null }

export async function POST(request) {
  const adminPin = process.env.ADMIN_PIN

  if (!adminPin) {
    return NextResponse.json({ error: 'ADMIN_PIN not configured in Vercel environment variables' }, { status: 500 })
  }

  // Check lockout
  if (attempts.lockedUntil && Date.now() < attempts.lockedUntil) {
    const minutesLeft = Math.ceil((attempts.lockedUntil - Date.now()) / 60000)
    return NextResponse.json({ error: `Too many failed attempts. Try again in ${minutesLeft} minute${minutesLeft === 1 ? '' : 's'}.` }, { status: 429 })
  }

  const { pin } = await request.json()

  if (pin !== adminPin) {
    attempts.count += 1
    if (attempts.count >= LOCKOUT_ATTEMPTS) {
      attempts.lockedUntil = Date.now() + LOCKOUT_MS
      attempts.count = 0
      return NextResponse.json({ error: 'Too many failed attempts. Locked for 15 minutes.' }, { status: 429 })
    }
    const remaining = LOCKOUT_ATTEMPTS - attempts.count
    return NextResponse.json({ error: `Incorrect PIN. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.` }, { status: 401 })
  }

  // Success — reset counter
  attempts.count = 0
  attempts.lockedUntil = null
  return NextResponse.json({ ok: true })
}
