import { NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM programmes WHERE active=true ORDER BY sort_order ASC, id ASC`
  return NextResponse.json(rows)
}
