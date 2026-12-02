import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM events ORDER BY event_date DESC`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const { title, description, event_date, event_time, location, type, image_url, free_entry, status } = body
  const rows = await sql`
    INSERT INTO events (title, description, event_date, event_time, location, type, image_url, free_entry, status)
    VALUES (${title}, ${description}, ${event_date}, ${event_time || null}, ${location}, ${type || 'aerobics'}, ${image_url || null}, ${free_entry ?? true}, ${status || 'upcoming'})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
