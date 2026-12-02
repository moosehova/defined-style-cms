import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'

// Public: submit contact form
export async function POST(req: NextRequest) {
  const { name, email, phone, subject, message } = await req.json()
  if (!name || !message) return NextResponse.json({ error: 'Name and message required' }, { status: 400 })
  const rows = await sql`
    INSERT INTO contact_submissions (name, email, phone, subject, message)
    VALUES (${name}, ${email||null}, ${phone||null}, ${subject||null}, ${message})
    RETURNING id, created_at`
  return NextResponse.json({ ok: true, id: rows[0].id }, { status: 201 })
}

// Admin: list submissions
export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const rows = await sql`SELECT * FROM contact_submissions ORDER BY created_at DESC`
  return NextResponse.json(rows)
}
