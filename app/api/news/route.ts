import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const pub = searchParams.get('published')
  const rows = pub === 'true'
    ? await sql`SELECT * FROM news WHERE published=true ORDER BY published_at DESC`
    : await sql`SELECT * FROM news ORDER BY created_at DESC`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { title, excerpt, content, category, image_url, published } = await req.json()
  const rows = await sql`
    INSERT INTO news (title, excerpt, content, category, image_url, published, published_at)
    VALUES (${title}, ${excerpt||null}, ${content||null}, ${category||'organization'}, ${image_url||null},
            ${published||false}, ${published ? new Date().toISOString() : null})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
