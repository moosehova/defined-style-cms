import { NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM news WHERE published=true ORDER BY published_at DESC`
  return NextResponse.json(rows)
}
