import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { name, email, phone } = await req.json()
  if (!name || !email) return NextResponse.json({ error: 'Name and email required' }, { status: 400 })
  const rows = await sql`
    INSERT INTO event_registrations (event_id, name, email, phone)
    VALUES (${id}, ${name}, ${email}, ${phone || null})
    RETURNING id, created_at`
  return NextResponse.json({ ok: true, id: rows[0].id }, { status: 201 })
}
