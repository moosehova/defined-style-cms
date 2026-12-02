import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM page_settings ORDER BY id`
  return NextResponse.json(rows)
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const pages = await req.json() as Array<{ slug: string; visible: boolean; meta_description: string }>
  for (const p of pages) {
    await sql`
      UPDATE page_settings SET visible=${p.visible}, meta_description=${p.meta_description || null}, updated_at=NOW()
      WHERE slug=${p.slug}`
  }
  return NextResponse.json({ ok: true })
}
