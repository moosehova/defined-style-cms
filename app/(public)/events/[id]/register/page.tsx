import sql from '@/lib/db'
import { notFound } from 'next/navigation'
import EventRegisterForm from './EventRegisterForm'

interface Event {
  id: number; title: string; event_date: string; event_time?: string; location: string; type: string; description?: string
}

async function getEvent(id: string): Promise<Event | null> {
  try {
    const rows = await sql`SELECT * FROM events WHERE id=${id}` as Event[]
    return rows[0] || null
  } catch {
    return null
  }
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function EventRegisterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await getEvent(id)
  if (!event) notFound()

  return (
    <div className="min-h-screen bg-surface py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-on-surface mb-2">Register for Event</h1>
          <div className="bg-primary/5 rounded-xl p-5 border border-primary/20">
            <h2 className="text-xl font-semibold text-primary">{event.title}</h2>
            <div className="flex flex-wrap gap-4 mt-3">
              <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-base">calendar_today</span>
                {fmtDate(event.event_date)}
              </span>
              {event.event_time && (
                <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-base">schedule</span>
                  {event.event_time}
                </span>
              )}
              <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-base">location_on</span>
                {event.location}
              </span>
            </div>
          </div>
        </div>
        <EventRegisterForm eventId={String(event.id)} eventTitle={event.title} />
      </div>
    </div>
  )
}
