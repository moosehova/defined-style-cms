import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const rows = await sql`SELECT content FROM page_content WHERE slug=${slug}`
  return NextResponse.json(rows[0]?.content ?? {})
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { slug } = await params
  const content = await req.json()
  await sql`
    INSERT INTO page_content (slug, content, updated_at)
    VALUES (${slug}, ${JSON.stringify(content)}, NOW())
    ON CONFLICT (slug) DO UPDATE SET content=${JSON.stringify(content)}, updated_at=NOW()`
  return NextResponse.json({ ok: true })
}
