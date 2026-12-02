import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT section, content FROM homepage_content ORDER BY id`
  const data: Record<string, unknown> = {}
  for (const r of rows) data[r.section as string] = r.content
  return NextResponse.json(data)
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  for (const [section, content] of Object.entries(body)) {
    await sql`
      INSERT INTO homepage_content (section, content, updated_at)
      VALUES (${section}, ${JSON.stringify(content)}, NOW())
      ON CONFLICT (section) DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()`
  }
  return NextResponse.json({ ok: true })
}
