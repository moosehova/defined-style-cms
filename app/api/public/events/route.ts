import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')
  const rows = type
    ? await sql`SELECT * FROM events WHERE status != 'cancelled' AND type=${type} ORDER BY event_date ASC`
    : await sql`SELECT * FROM events WHERE status != 'cancelled' ORDER BY event_date ASC`
  return NextResponse.json(rows)
}
