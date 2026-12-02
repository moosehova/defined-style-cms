import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT * FROM partners WHERE active=true ORDER BY sort_order ASC, id ASC`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, tier, logo_url, website, sort_order } = await req.json()
  const rows = await sql`
    INSERT INTO partners (name, tier, logo_url, website, sort_order)
    VALUES (${name}, ${tier||'community'}, ${logo_url||null}, ${website||null}, ${sort_order||0})
    RETURNING *`
  return NextResponse.json(rows[0], { status: 201 })
}
