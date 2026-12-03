import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const body = await req.json()
  const { title, description, event_date, event_time, location, type, image_url, free_entry, status, organizer_name, rsvp_link } = body
  const rows = await sql`
    UPDATE events SET title=${title}, description=${description}, event_date=${event_date},
    event_time=${event_time||null}, location=${location}, type=${type}, image_url=${image_url||null},
    free_entry=${free_entry}, status=${status}, organizer_name=${organizer_name||null},
    rsvp_link=${rsvp_link||null}, updated_at=NOW()
    WHERE id=${id} RETURNING *`
  return NextResponse.json(rows[0])
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  await sql`DELETE FROM events WHERE id=${id}`
  return NextResponse.json({ ok: true })
}
