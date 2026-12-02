import { NextResponse, NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const rows = await sql`SELECT id, username, created_at FROM admin_users ORDER BY id`
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { username, password } = await req.json()
  if (!username || !password) return NextResponse.json({ error: 'Username and password required' }, { status: 400 })
  const existing = await sql`SELECT id FROM admin_users WHERE username = ${username}`
  if (existing.length > 0) return NextResponse.json({ error: 'Username already exists' }, { status: 409 })
  const hash = await bcrypt.hash(password, 12)
  const [user] = await sql`INSERT INTO admin_users (username, password_hash) VALUES (${username}, ${hash}) RETURNING id, username, created_at`
  return NextResponse.json(user, { status: 201 })
}
