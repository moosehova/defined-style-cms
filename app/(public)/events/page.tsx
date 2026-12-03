import type { Metadata } from 'next'
import Link from 'next/link'
import sql from '@/lib/db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Events & Marathons — Defined Style Health & Fitness Zambia',
  description: 'Upcoming fitness events, marathons, and running races across Zambia.',
}

type DbEvent = {
  id: number
  title: string
  description: string | null
  event_date: string
  event_time: string | null
  location: string
  type: string
  image_url: string | null
  free_entry: boolean
  status: string
  organizer_name: string | null
  rsvp_link: string | null
}

function typeToIcon(type: string): string {
  const t = (type ?? '').toLowerCase()
  if (t.includes('aerobic') || t.includes('gymnastics') || t.includes('mania')) return 'sports_gymnastics'
  if (t.includes('marathon') || t.includes('running') || t.includes('race') || t.includes('run')) return 'sprint'
  if (t.includes('corporate') || t.includes('enterprise')) return 'corporate_fare'
  if (t.includes('community') || t.includes('outreach') || t.includes('bootcamp')) return 'volunteer_activism'
  return 'directions_run'
}

function fmtDate(d: string | null): string {
  if (!d) return 'TBC'
  try { return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' }) }
  catch { return 'TBC' }
}

const fallbackEvents = [
  { icon: 'sports_gymnastics', date: 'TBC', title: 'Aerobics Mania Lusaka', location: 'OYDC Stadium, Lusaka', price: 'Free', type: 'Aerobics', rsvpLink: null },
  { icon: 'sprint', date: 'TBC', title: 'Lusaka Half Marathon', location: 'Lusaka CBD, Zambia', price: 'K200', type: 'Marathon', rsvpLink: null },
  { icon: 'directions_run', date: 'TBC', title: 'Corporate 5K Challenge', location: 'Manda Hill, Lusaka', price: 'K150', type: 'Corporate Race', rsvpLink: null },
  { icon: 'sports_gymnastics', date: 'TBC', title: 'Aerobics Mania Ndola', location: 'Arthur Davies Stadium, Ndola', price: 'Free', type: 'Aerobics', rsvpLink: null },
  { icon: 'sprint', date: 'TBC', title: 'Livingstone Marathon', location: 'Livingstone City Center', price: 'K250', type: 'Marathon', rsvpLink: null },
  { icon: 'directions_run', date: 'TBC', title: 'Provincial Run Series', location: 'Nationwide · Multiple Cities', price: 'K100', type: 'Community Race', rsvpLink: null },
]

async function getEvents() {
  try {
    const rows = await sql`SELECT * FROM events WHERE status != 'cancelled' ORDER BY event_date ASC` as DbEvent[]
    return rows
  } catch {
    return []
  }
}

export default async function EventsPage() {
  const dbEvents = await getEvents()
  const events = dbEvents.length > 0
    ? dbEvents.map(e => ({
        icon: typeToIcon(e.type),
        date: fmtDate(e.event_date),
        title: e.title,
        location: e.location,
        price: e.free_entry ? 'Free' : 'Register',
        type: e.type,
        rsvpLink: e.rsvp_link,
      }))
    : fallbackEvents

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-space-xl border-b border-outline-variant/20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg text-center relative z-10">
          <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-highest text-primary font-label-md text-label-md uppercase tracking-wider mb-space-sm">
            <span className="material-symbols-outlined text-sm">event</span>
            <span>Events &amp; Marathons</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg lg:text-[42px] lg:leading-[50px] font-bold text-on-surface tracking-tight max-w-3xl mx-auto">
            Upcoming Events &amp; Races
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl mx-auto">
            From mass aerobics festivals to competitive marathons — Defined Style brings Zambia together through movement. Join thousands of participants across the country.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
          {[
            { icon: 'event', stat: '20+', label: 'Events Per Year' },
            { icon: 'location_on', stat: '10', label: 'Provinces Covered' },
            { icon: 'groups', stat: '45k+', label: 'Annual Participants' },
            { icon: 'emoji_events', stat: '12+', label: 'Years Running' },
          ].map(s => (
            <div key={s.label} className="bg-surface-container-low rounded-2xl p-space-md shadow-sm flex flex-col gap-space-xs">
              <span className="material-symbols-outlined text-primary text-2xl">{s.icon}</span>
              <span className="font-headline-sm text-headline-sm font-bold text-on-surface">{s.stat}</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="mb-space-lg">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Schedule</span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">Upcoming Events</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Dates are confirmed as events are scheduled. Check back regularly or follow our social channels for announcements.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {events.map((event, i) => (
            <div key={`${event.title}-${i}`} className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-outline-variant/20 flex flex-col">
              <div className="h-40 bg-surface-container-high flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <span className="material-symbols-outlined text-6xl text-primary/20">{event.icon}</span>
                <span className="absolute top-space-sm left-space-sm font-label-sm text-label-sm px-2 py-1 rounded-full bg-primary text-on-primary uppercase">{event.type}</span>
                <span className="absolute top-space-sm right-space-sm font-title-sm text-title-sm font-bold px-2 py-1 rounded-full bg-primary-fixed text-on-primary-fixed">{event.price}</span>
              </div>
              <div className="p-space-lg flex flex-col gap-space-sm flex-1">
                <div className="flex items-center gap-space-xs text-outline">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  <span className="font-label-sm text-label-sm">{event.date}</span>
                </div>
                <h3 className="font-title-lg text-title-lg font-semibold text-on-surface">{event.title}</h3>
                <div className="flex items-center gap-space-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <span className="font-body-sm text-body-sm">{event.location}</span>
                </div>
                {event.rsvpLink ? (
                  <a href={event.rsvpLink} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center justify-center h-10 px-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors">
                    Register Now
                  </a>
                ) : (
                  <Link href="/contact" className="mt-auto inline-flex items-center justify-center h-10 px-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors">
                    Register Interest
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg pb-space-xl">
        <div className="bg-primary text-on-primary rounded-3xl p-space-lg lg:p-space-xl shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline-md text-headline-md lg:font-headline-lg font-bold text-white leading-tight">
              Don&apos;t Miss the Next Event.
            </h2>
            <p className="font-body-md text-body-md text-white/90 mt-space-xs">
              Register your interest or get in touch to organize a custom event with Defined Style Fitness.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-sm shrink-0">
            <Link href="/contact" className="px-7 h-12 rounded-full bg-white text-primary font-label-lg text-label-lg font-bold hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center gap-2">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
