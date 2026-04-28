// app/api/admin/load/route.js
// Returns the current content.config.js as parsed JSON for the admin UI
import { NextResponse } from 'next/server'
import content from '../../../../config/content.config'

export async function GET() {
  return NextResponse.json({ content })
}
