import { NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

export async function GET() {
  const [contacts, registrations, partnerships] = await Promise.all([
    sql`SELECT COUNT(*) FROM contact_submissions WHERE read = false`,
    sql`SELECT COUNT(*) FROM event_registrations WHERE read = false`,
    sql`SELECT COUNT(*) FROM partnership_enquiries WHERE read = false`,
  ])
  const total =
    Number(contacts[0].count) +
    Number(registrations[0].count) +
    Number(partnerships[0].count)
  return NextResponse.json({
    total,
    contacts: Number(contacts[0].count),
    registrations: Number(registrations[0].count),
    partnerships: Number(partnerships[0].count),
  })
}
