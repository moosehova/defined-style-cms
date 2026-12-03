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
  const { title, description, event_date, event_time, location, type, image_url, free_entry, status, organizer_name, rsvp_link } = body
  const rows = await sql`
    INSERT INTO events (title, description, event_date, event_time, location, type, image_url, free_entry, status, organizer_name, rsvp_link)
    VALUES (${title}, ${description}, ${event_date}, ${event_time || null}, ${location}, ${type || 'Co-organizer'}, ${image_url || null}, ${free_entry ?? true}, ${status || 'upcoming'}, ${organizer_name || null}, ${rsvp_link || null})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
