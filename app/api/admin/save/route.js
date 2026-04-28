// app/api/admin/save/route.js
// ── How this works ────────────────────────────────────────────────────────
// 1. Client POSTs { pin, content } to this endpoint
// 2. We verify the PIN against ADMIN_PIN env var
// 3. We build a new content.config.js file string from the content object
// 4. We commit it to GitHub via the GitHub Contents API
// 5. Vercel detects the commit and auto-redeploys (usually within 60s)
//
// Required Vercel environment variables:
//   ADMIN_PIN       — the password for /admin
//   GITHUB_TOKEN    — Personal Access Token with 'repo' scope (or 'contents:write')
//   GITHUB_OWNER    — your GitHub username or org (e.g. 'janedoe')
//   GITHUB_REPO     — repository name (e.g. 'tradie-template')
//   GITHUB_BRANCH   — branch to commit to (e.g. 'main') — defaults to 'main'
// ─────────────────────────────────────────────────────────────────────────
import { NextResponse } from 'next/server'

const FILE_PATH = 'config/content.config.js'

function buildFileContent(content) {
  return `// config/content.config.js
// ── Auto-updated via admin dashboard on ${new Date().toISOString()} ──

const content = ${JSON.stringify(content, null, 2)}

export default content
`
}

export async function POST(request) {
  const { pin, content } = await request.json()

  // ── Auth ──────────────────────────────────────────────────────────────
  const adminPin = process.env.ADMIN_PIN
  if (!adminPin || pin !== adminPin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Content validation — must be a real object with all required keys before committing to GitHub
  const REQUIRED_KEYS = ['phone', 'phoneDisplay', 'email', 'hours', 'services', 'testimonials', 'faq', 'badges']
  if (!content || typeof content !== 'object' || Array.isArray(content)) {
    return NextResponse.json({ error: 'Invalid content: expected an object.' }, { status: 400 })
  }
  const missing = REQUIRED_KEYS.filter(k => !(k in content))
  if (missing.length > 0) {
    return NextResponse.json({ error: `Invalid content: missing required fields: ${missing.join(', ')}` }, { status: 400 })
  }

  // ── Env check ─────────────────────────────────────────────────────────
  const token  = process.env.GITHUB_TOKEN
  const owner  = process.env.GITHUB_OWNER
  const repo   = process.env.GITHUB_REPO
  const branch = process.env.GITHUB_BRANCH || 'main'

  if (!token || !owner || !repo) {
    return NextResponse.json({
      error: 'GitHub credentials not configured. Set GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO in Vercel environment variables.',
    }, { status: 500 })
  }

  const apiBase = `https://api.github.com/repos/${owner}/${repo}/contents/${FILE_PATH}`
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
    'X-GitHub-Api-Version': '2022-11-28',
  }

  try {
    // ── Get current file SHA (required for update) ──────────────────────
    const getRes  = await fetch(`${apiBase}?ref=${branch}`, { headers })
    const getJson = await getRes.json()
    const sha     = getJson.sha

    if (!sha) {
      return NextResponse.json({ error: 'Could not read current file from GitHub. Check GITHUB_OWNER and GITHUB_REPO.' }, { status: 500 })
    }

    // ── Build new file content ───────────────────────────────────────────
    const fileContent = buildFileContent(content)
    const base64      = Buffer.from(fileContent).toString('base64')

    // ── Commit ────────────────────────────────────────────────────────────
    const putRes = await fetch(apiBase, {
      method:  'PUT',
      headers,
      body: JSON.stringify({
        message: `Update content via admin dashboard [${new Date().toISOString().slice(0, 10)}]`,
        content: base64,
        sha,
        branch,
      }),
    })

    if (!putRes.ok) {
      const err = await putRes.json()
      return NextResponse.json({ error: err.message || 'GitHub commit failed' }, { status: 500 })
    }

    return NextResponse.json({ ok: true, message: 'Committed to GitHub. Vercel will redeploy in ~60 seconds.' })

  } catch (err) {
    console.error('Admin save error:', err)
    return NextResponse.json({ error: 'Unexpected error. Check server logs.' }, { status: 500 })
  }
}
