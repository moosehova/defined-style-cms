import sql from '@/lib/db'
import Link from 'next/link'

interface Event {
  id: number; title: string; description: string; event_date: string; event_time?: string
  location: string; type: string; image_url?: string; free_entry: boolean; status: string
  organizer_name?: string; rsvp_link?: string
}

async function getEvents(): Promise<Event[]> {
  try {
    return await sql`SELECT * FROM events WHERE status != 'cancelled' ORDER BY event_date ASC` as Event[]
  } catch {
    return []
  }
}

export const metadata = { title: 'Events & Marathons — Defined Style Fitness' }

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
}

const typeLabels: Record<string, string> = {
  marathon: 'Marathon',
  aerobics_mania: 'Aerobics Mania',
  community_camp: 'Community Camp',
  corporate_challenge: 'Corporate Challenge',
}

export default async function EventsPage() {
  const events = await getEvents()
  const now = new Date()
  const upcoming = events.filter(e => new Date(e.event_date) >= now)
  const past = events.filter(e => new Date(e.event_date) < now)

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Events &amp; Marathons</h1>
            <p className="text-xl text-on-primary/80">
              Join thousands of participants at Zambia&apos;s most exciting fitness events.
            </p>
          </div>
        </div>
      </section>

      {/* Event types */}
      <section className="py-10 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {Object.entries(typeLabels).map(([key, label]) => (
              <div key={key} className="flex items-center gap-2 px-4 py-2 bg-surface border border-outline-variant rounded-full">
                <span className="material-symbols-outlined text-primary text-base">
                  {key === 'marathon' ? 'directions_run' : key === 'aerobics_mania' ? 'sports_gymnastics' : key === 'community_camp' ? 'park' : 'business'}
                </span>
                <span className="text-sm font-medium text-on-surface">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-on-surface mb-8">
            Upcoming Events {upcoming.length > 0 && <span className="ml-2 text-sm font-normal text-on-surface-variant">({upcoming.length})</span>}
          </h2>
          {upcoming.length > 0 ? (
            <div className="space-y-6">
              {upcoming.map(e => (
                <article key={e.id} className="bg-white rounded-xl border border-outline-variant overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-56 h-48 md:h-auto bg-primary/5 shrink-0 relative overflow-hidden">
                      {e.image_url ? (
                        <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-5xl text-primary/20">event</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {typeLabels[e.type] || e.type?.replace(/_/g, ' ')}
                        </span>
                        {e.free_entry && (
                          <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">Free Entry</span>
                        )}
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          e.status === 'upcoming' ? 'bg-primary/10 text-primary' : 'bg-surface-container text-on-surface-variant'
                        }`}>
                          {e.status}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-on-surface mb-3">{e.title}</h3>
                      {e.description && <p className="text-on-surface-variant text-sm leading-relaxed mb-4 line-clamp-3">{e.description}</p>}
                      <div className="flex flex-wrap gap-4 mb-4">
                        <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-base">calendar_today</span>
                          {fmtDate(e.event_date)}
                        </span>
                        {e.event_time && (
                          <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                            <span className="material-symbols-outlined text-base">schedule</span>
                            {e.event_time}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-base">location_on</span>
                          {e.location}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Link href={`/events/${e.id}/register`} className="px-5 py-2 bg-primary text-on-primary text-sm font-medium rounded-full hover:bg-primary/90 transition-colors">
                          Register Now
                        </Link>
                        {e.rsvp_link && (
                          <a href={e.rsvp_link} target="_blank" rel="noopener noreferrer" className="px-5 py-2 border border-primary text-primary text-sm font-medium rounded-full hover:bg-primary/5 transition-colors">
                            External RSVP
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-on-surface-variant bg-surface-container-low rounded-xl border border-outline-variant">
              <span className="material-symbols-outlined text-5xl mb-4 opacity-30">event_busy</span>
              <p className="text-lg">No upcoming events right now.</p>
              <p className="text-sm mt-2">Follow us on social media to be notified when new events are announced.</p>
            </div>
          )}
        </div>
      </section>

      {/* Past events */}
      {past.length > 0 && (
        <section className="py-16 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-on-surface mb-8">Past Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {past.slice(0, 6).map(e => (
                <div key={e.id} className="bg-white rounded-xl border border-outline-variant overflow-hidden opacity-80">
                  <div className="h-36 bg-primary/5 relative">
                    {e.image_url ? (
                      <img src={e.image_url} alt={e.title} className="w-full h-full object-cover grayscale-[40%]" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-primary/20">event</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-on-surface-variant">{fmtDate(e.event_date)} · {e.location}</span>
                    <h3 className="font-semibold text-on-surface mt-1">{e.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
