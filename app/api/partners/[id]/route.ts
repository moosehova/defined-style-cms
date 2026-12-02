import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const { name, tier, logo_url, website, sort_order, active } = await req.json()
  const rows = await sql`
    UPDATE partners SET name=${name}, tier=${tier}, logo_url=${logo_url||null},
    website=${website||null}, sort_order=${sort_order||0}, active=${active !== false}
    WHERE id=${id} RETURNING *`
  return NextResponse.json(rows[0])
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  await sql`DELETE FROM partners WHERE id=${id}`
  return NextResponse.json({ ok: true })
}
