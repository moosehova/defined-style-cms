import { NextRequest, NextResponse } from 'next/server'
import sql from '@/lib/db'
import { getSession } from '@/lib/auth'
export const dynamic = 'force-dynamic'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const { name, description, full_description, type, slug, schedule, price, capacity, active, image_url } = await req.json()
  const rows = await sql`
    UPDATE programmes SET name=${name}, description=${description||null}, full_description=${full_description||null},
    type=${type}, slug=${slug||null}, schedule=${schedule||null}, price=${price||null}, capacity=${capacity||null},
    active=${active !== false}, image_url=${image_url||null}, updated_at=NOW()
    WHERE id=${id} RETURNING *`
  return NextResponse.json(rows[0])
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  await sql`DELETE FROM programmes WHERE id=${id}`
  return NextResponse.json({ ok: true })
}
