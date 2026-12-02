import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM staff WHERE active=true ORDER BY sort_order ASC, id ASC`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, role, bio, photo_url, sort_order } = await req.json()
  const rows = await sql`
    INSERT INTO staff (name, role, bio, photo_url, sort_order)
    VALUES (${name}, ${role||null}, ${bio||null}, ${photo_url||null}, ${sort_order||0})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
