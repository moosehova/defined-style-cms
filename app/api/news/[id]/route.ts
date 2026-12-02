import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { title, excerpt, content, category, image_url, published } = await req.json()
  const rows = await sql`
    UPDATE news SET title=${title}, excerpt=${excerpt||null}, content=${content||null},
    category=${category}, image_url=${image_url||null}, published=${published},
    published_at=${published ? new Date().toISOString() : null}, updated_at=NOW()
    WHERE id=${params.id} RETURNING *`
  return NextResponse.json(rows[0])
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await sql`DELETE FROM news WHERE id=${params.id}`
  return NextResponse.json({ ok: true })
}
