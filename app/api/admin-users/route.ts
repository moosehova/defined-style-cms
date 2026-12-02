import { NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  // Return users without password_hash
  const rows = await sql`SELECT id, username, created_at FROM admin_users ORDER BY id`
  return NextResponse.json(rows)
}
