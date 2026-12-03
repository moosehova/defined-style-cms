import sql from '@/lib/db'
import Link from 'next/link'

interface Event {
  id: number; title: string; description: string; event_date: string; event_time?: string
  location: string; image_url?: string; free_entry: boolean; status: string
}

async function getAerobicsEvents(): Promise<Event[]> {
  try {
    return await sql`SELECT * FROM events WHERE type='aerobics_mania' AND status != 'cancelled' ORDER BY event_date ASC` as Event[]
  } catch {
    return []
  }
}

export const metadata = { title: 'Aerobics Mania Series — Defined Style Fitness' }

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function AerobicsMania() {
  const events = await getAerobicsEvents()
  const upcoming = events.filter(e => new Date(e.event_date) >= new Date())

  return (
    <>
      {/* Hero */}
      <section className="bg-tertiary text-on-tertiary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-on-tertiary/10 rounded-full text-sm font-medium mb-6">
              Signature Series
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Aerobics Mania Series</h1>
            <p className="text-xl text-on-tertiary/80 mb-8">
              Zambia&apos;s most electrifying outdoor aerobics event — expert instructors, pumping beats, and an unstoppable community.
            </p>
            <Link href="#events" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-tertiary font-semibold rounded-full hover:bg-white/90 transition-colors">
              <span className="material-symbols-outlined text-xl">sports_gymnastics</span>
              View Upcoming Sessions
            </Link>
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-on-surface mb-6">What is Aerobics Mania?</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-4">
                Aerobics Mania is Defined Style&apos;s flagship event series — a celebration of movement, music, and community. Each session brings together hundreds of participants for a high-energy outdoor aerobics workout led by certified instructors.
              </p>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                Whether you&apos;re a first-timer or a fitness veteran, Aerobics Mania is designed to be inclusive, fun, and deeply motivating.
              </p>
              <ul className="space-y-3">
                {[
                  'Open to all fitness levels — beginners welcome',
                  'Expert certified instructors',
                  'Music-driven high-energy sessions',
                  'Prizes, giveaways, and community spirit',
                  'Free or affordable entry',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'sports_gymnastics', label: 'Live Aerobics', desc: 'High-intensity group classes' },
                { icon: 'groups', label: '500+ Participants', desc: 'Per event on average' },
                { icon: 'music_note', label: 'Live DJ Sets', desc: 'Pumping beats all session' },
                { icon: 'emoji_events', label: 'Prizes', desc: 'For top performers' },
              ].map(f => (
                <div key={f.label} className="bg-tertiary/10 rounded-xl p-5 border border-tertiary/20">
                  <span className="material-symbols-outlined text-2xl text-tertiary mb-3">{f.icon}</span>
                  <h3 className="font-semibold text-on-surface">{f.label}</h3>
                  <p className="text-sm text-on-surface-variant mt-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section id="events" className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-on-surface mb-8">Upcoming Aerobics Mania Sessions</h2>
          {upcoming.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcoming.map(e => (
                <div key={e.id} className="bg-white rounded-xl overflow-hidden border border-outline-variant hover:shadow-md transition-shadow">
                  <div className="h-44 bg-tertiary/10 relative">
                    {e.image_url ? (
                      <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-5xl text-tertiary/30">sports_gymnastics</span>
                      </div>
                    )}
                    {e.free_entry && (
                      <span className="absolute top-3 right-3 px-2 py-1 bg-success text-white text-xs font-medium rounded-full">Free</span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-on-surface mb-3">{e.title}</h3>
                    {e.description && <p className="text-sm text-on-surface-variant mb-3 line-clamp-2">{e.description}</p>}
                    <div className="space-y-1.5 mb-4">
                      <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">calendar_today</span>
                        {fmtDate(e.event_date)}
                        {e.event_time && ` at ${e.event_time}`}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {e.location}
                      </div>
                    </div>
                    <Link href={`/events/${e.id}/register`} className="block w-full text-center px-4 py-2 bg-tertiary text-on-tertiary text-sm font-medium rounded-full hover:bg-tertiary/90 transition-colors">
                      Register Free
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl border border-outline-variant text-on-surface-variant">
              <span className="material-symbols-outlined text-5xl mb-4 opacity-30">sports_gymnastics</span>
              <p className="text-lg">No upcoming sessions right now.</p>
              <p className="text-sm mt-2">Follow us to be notified when the next session is announced.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-tertiary text-on-tertiary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-3">Want to Partner or Sponsor?</h2>
          <p className="text-on-tertiary/80 mb-6">Aerobics Mania reaches thousands of health-conscious Zambians. Partner with us for maximum brand visibility.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-tertiary font-semibold rounded-full hover:bg-white/90 transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}
