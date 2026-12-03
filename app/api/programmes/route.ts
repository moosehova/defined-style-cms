import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM programmes ORDER BY sort_order ASC, id ASC`
  return NextResponse.json(rows)
}

export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { order } = await req.json() as { order: number[] }
  await Promise.all(order.map((id, idx) => sql`UPDATE programmes SET sort_order=${idx + 1} WHERE id=${id}`))
  return NextResponse.json({ ok: true })
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, description, full_description, type, slug, schedule, price, capacity, image_url, active } = await req.json()
  const countRes = await sql`SELECT COALESCE(MAX(sort_order),0)+1 AS next FROM programmes`
  const next = countRes[0].next
  const rows = await sql`
    INSERT INTO programmes (name, description, full_description, type, slug, schedule, price, capacity, image_url, active, sort_order)
    VALUES (${name}, ${description||null}, ${full_description||null}, ${type||'flagship'}, ${slug||null}, ${schedule||null}, ${price||null}, ${capacity||null}, ${image_url||null}, ${active !== false}, ${next})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
