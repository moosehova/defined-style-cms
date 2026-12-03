import { NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

export async function GET() {
  const rows = await sql`SELECT key, value FROM site_settings`
  const settings: Record<string, string> = {}
  for (const r of rows) settings[r.key as string] = r.value as string
  return NextResponse.json(settings)
}
