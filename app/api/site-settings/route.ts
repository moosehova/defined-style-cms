import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM site_settings ORDER BY sort_order, id`
  return NextResponse.json(rows)
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const updates: { key: string; value: string }[] = await req.json()
  for (const { key, value } of updates) {
    await sql`UPDATE site_settings SET value=${value}, updated_at=NOW() WHERE key=${key}`
  }
  return NextResponse.json({ ok: true })
}
