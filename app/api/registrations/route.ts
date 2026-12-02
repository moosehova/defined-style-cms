import { NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`
    SELECT r.*, e.title as event_name FROM event_registrations r
    LEFT JOIN events e ON e.id = r.event_id
    ORDER BY r.created_at DESC`
  return NextResponse.json(rows)
}
