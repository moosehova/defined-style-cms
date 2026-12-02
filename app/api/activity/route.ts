import { NextResponse } from 'next/server'
import sql from '@/lib/db'
export const dynamic = 'force-dynamic'

interface Row {
  id: number
  name: string
  type: string
  created_at: string
  updated_at?: string
  action?: string
}

export async function GET() {
  const [events, news, programmes, partners, registrations, contacts, partnerships, media] = await Promise.all([
    sql`SELECT id, title as name, created_at, updated_at, 'event' as type FROM events ORDER BY GREATEST(created_at, COALESCE(updated_at, created_at)) DESC LIMIT 10`,
    sql`SELECT id, title as name, created_at, updated_at, 'news' as type FROM news ORDER BY GREATEST(created_at, COALESCE(updated_at, created_at)) DESC LIMIT 10`,
    sql`SELECT id, name, created_at, updated_at, 'programme' as type FROM programmes ORDER BY GREATEST(created_at, COALESCE(updated_at, created_at)) DESC LIMIT 10`,
    sql`SELECT id, name, created_at, 'partner' as type FROM partners ORDER BY created_at DESC LIMIT 10`,
    sql`SELECT id, name, created_at, 'registration' as type FROM event_registrations ORDER BY created_at DESC LIMIT 15`,
    sql`SELECT id, name, created_at, 'contact' as type FROM contact_submissions ORDER BY created_at DESC LIMIT 15`,
    sql`SELECT id, name, created_at, 'partnership_enquiry' as type FROM partnership_enquiries ORDER BY created_at DESC LIMIT 15`,
    sql`SELECT id, filename as name, created_at, 'media' as type FROM media_items ORDER BY created_at DESC LIMIT 10`,
  ]) as Row[][]

  const tagged: Row[] = [
    ...events.map(r => ({ ...r, action: r.updated_at && r.updated_at !== r.created_at ? 'updated' : 'created' })),
    ...news.map(r => ({ ...r, action: r.updated_at && r.updated_at !== r.created_at ? 'updated' : 'created' })),
    ...programmes.map(r => ({ ...r, action: r.updated_at && r.updated_at !== r.created_at ? 'updated' : 'created' })),
    ...partners.map(r => ({ ...r, action: 'created' })),
    ...registrations.map(r => ({ ...r, action: 'received' })),
    ...contacts.map(r => ({ ...r, action: 'received' })),
    ...partnerships.map(r => ({ ...r, action: 'received' })),
    ...media.map(r => ({ ...r, action: 'uploaded' })),
  ]

  const all = tagged
    .map(r => ({
      id: `${r.type}-${r.id}`,
      type: r.type,
      name: r.name,
      action: r.action,
      at: r.updated_at && r.action === 'updated' ? r.updated_at : r.created_at,
    }))
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 50)

  return NextResponse.json(all)
}
