import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import sql from '@/lib/db'
import { signToken, COOKIE } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()
  if (!username || !password)
    return NextResponse.json({ error: 'Missing credentials' }, { status: 400 })

  const rows = await sql`SELECT * FROM admin_users WHERE username = ${username} LIMIT 1`
  const user = rows[0]
  if (!user || !(await bcrypt.compare(password, user.password_hash)))
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const token = await signToken({ id: user.id, username: user.username })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, token, { httpOnly: true, sameSite: 'lax', maxAge: 86400 })
  return res
}
