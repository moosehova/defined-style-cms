import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM programmes ORDER BY id ASC`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, description, full_description, type, slug, schedule, price, capacity, image_url, active } = await req.json()
  const rows = await sql`
    INSERT INTO programmes (name, description, full_description, type, slug, schedule, price, capacity, image_url, active)
    VALUES (${name}, ${description||null}, ${full_description||null}, ${type||'flagship'}, ${slug||null}, ${schedule||null}, ${price||null}, ${capacity||null}, ${image_url||null}, ${active !== false})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
