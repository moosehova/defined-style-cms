import Link from 'next/link'
import PublicHeader from '@/app/components/PublicHeader'
import PublicFooter from '@/app/components/PublicFooter'

interface Programme {
  id: number; name: string; description: string; type: string; image_url?: string; slug?: string; price?: string; schedule?: string
}
interface Event {
  id: number; title: string; description: string; event_date: string; location: string; type: string; image_url?: string; free_entry: boolean
}
interface Partner {
  id: number; name: string; tier: string; logo_url?: string; website?: string
}

async function getData() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const [programmes, events, partners] = await Promise.all([
    fetch(`${base}/api/public/programmes`, { cache: 'no-store' }).then(r => r.json()).catch(() => []),
    fetch(`${base}/api/public/events`, { cache: 'no-store' }).then(r => r.json()).catch(() => []),
    fetch(`${base}/api/public/partners`, { cache: 'no-store' }).then(r => r.json()).catch(() => []),
  ])
  return {
    programmes: (Array.isArray(programmes) ? programmes : []) as Programme[],
    events: (Array.isArray(events) ? events : []) as Event[],
    partners: (Array.isArray(partners) ? partners : []) as Partner[],
  }
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default async function HomePage() {
  const { programmes, events, partners } = await getData()
  const upcomingEvents = events.slice(0, 3)
  const featuredProgrammes = programmes.slice(0, 3)
  const featuredPartners = partners.slice(0, 6)

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <PublicHeader />
      <main className="flex-1">

        {/* Hero */}
        <section className="relative bg-primary text-on-primary overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-container to-primary" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 bg-on-primary/10 rounded-full text-sm font-medium mb-6">
                🇿🇲 Zambia&apos;s Premier Fitness Community
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Transform Your Life with<br />Defined Style
              </h1>
              <p className="text-lg sm:text-xl text-on-primary/80 mb-8 leading-relaxed">
                Join thousands of Zambians on the journey to a stronger, healthier life — through expert-led fitness programmes, community events, and corporate wellness solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/programmes" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-colors">
                  <span className="material-symbols-outlined text-xl">fitness_center</span>
                  Explore Programmes
                </Link>
                <Link href="/events" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-xl">event</span>
                  Upcoming Events
                </Link>
              </div>
            </div>
          </div>
          {/* Stats strip */}
          <div className="relative border-t border-on-primary/20 bg-on-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-3 gap-4 text-center">
              {[
                { value: '10+', label: 'Years of Experience' },
                { value: '5,000+', label: 'Community Members' },
                { value: '50+', label: 'Annual Events' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-on-primary/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Programmes */}
        <section className="py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-on-surface">Our Programmes</h2>
                <p className="text-on-surface-variant mt-1">Expert-led fitness for every goal and level</p>
              </div>
              <Link href="/programmes" className="hidden sm:flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all">
                View all <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
            {featuredProgrammes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProgrammes.map(p => (
                  <div key={p.id} className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant hover:shadow-md transition-shadow group">
                    <div className="h-48 bg-primary/10 relative overflow-hidden">
                      {p.image_url ? (
                        <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-6xl text-primary/30">fitness_center</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full mb-2 capitalize">
                        {p.type}
                      </span>
                      <h3 className="text-lg font-semibold text-on-surface mb-2">{p.name}</h3>
                      {p.description && <p className="text-sm text-on-surface-variant line-clamp-2 mb-3">{p.description}</p>}
                      <div className="flex items-center justify-between">
                        {p.schedule && (
                          <span className="flex items-center gap-1 text-xs text-on-surface-variant">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            {p.schedule}
                          </span>
                        )}
                        {p.price && <span className="text-sm font-semibold text-primary">{p.price}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-on-surface-variant">
                <span className="material-symbols-outlined text-5xl mb-3 opacity-30">fitness_center</span>
                <p>Programmes coming soon.</p>
              </div>
            )}
            <div className="mt-8 text-center sm:hidden">
              <Link href="/programmes" className="inline-flex items-center gap-1 text-primary font-medium">
                View all programmes <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-16 lg:py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-on-surface">Upcoming Events</h2>
                <p className="text-on-surface-variant mt-1">Marathons, aerobics series and community camps</p>
              </div>
              <Link href="/events" className="hidden sm:flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all">
                All events <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
            {upcomingEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {upcomingEvents.map(e => (
                  <div key={e.id} className="bg-white rounded-xl overflow-hidden border border-outline-variant hover:shadow-md transition-shadow">
                    <div className="h-40 bg-primary/5 relative overflow-hidden">
                      {e.image_url ? (
                        <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-5xl text-primary/20">event</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full capitalize">
                          {e.type?.replace(/_/g, ' ')}
                        </span>
                        {e.free_entry && <span className="px-2 py-0.5 bg-success/10 text-success text-xs font-medium rounded-full">Free</span>}
                      </div>
                      <h3 className="font-semibold text-on-surface mb-2">{e.title}</h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">calendar_today</span>
                          {fmtDate(e.event_date)}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">location_on</span>
                          {e.location}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-on-surface-variant">
                <span className="material-symbols-outlined text-5xl mb-3 opacity-30">event</span>
                <p>No upcoming events at the moment. Check back soon!</p>
              </div>
            )}
          </div>
        </section>

        {/* Aerobics Mania CTA */}
        <section className="py-16 lg:py-20 bg-tertiary text-on-tertiary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1">
              <span className="inline-block px-3 py-1 bg-on-tertiary/10 rounded-full text-sm font-medium mb-4">
                Signature Series
              </span>
              <h2 className="text-3xl font-bold mb-4">Aerobics Mania Series</h2>
              <p className="text-on-tertiary/80 text-lg mb-6">
                Our flagship outdoor aerobics event series — high-energy group fitness, expert instructors, and an electrifying community atmosphere.
              </p>
              <Link href="/aerobics-mania" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-tertiary font-semibold rounded-full hover:bg-white/90 transition-colors">
                Learn More <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Link>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              {[
                { icon: 'groups', label: 'Community-Driven', desc: 'Open to all fitness levels' },
                { icon: 'music_note', label: 'High Energy', desc: 'Pumping music & pro instructors' },
                { icon: 'park', label: 'Outdoor Sessions', desc: 'Fresh air, great vibes' },
                { icon: 'emoji_events', label: 'Prizes & Awards', desc: 'For top performers' },
              ].map(f => (
                <div key={f.label} className="bg-on-tertiary/10 rounded-xl p-4">
                  <span className="material-symbols-outlined text-2xl mb-2">{f.icon}</span>
                  <div className="font-semibold text-sm">{f.label}</div>
                  <div className="text-xs text-on-tertiary/70 mt-0.5">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        {featuredPartners.length > 0 && (
          <section className="py-16 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-on-surface">Our Partners &amp; Sponsors</h2>
                <p className="text-on-surface-variant mt-1">Organisations making healthy living possible in Zambia</p>
              </div>
              <div className="flex flex-wrap justify-center gap-6 items-center">
                {featuredPartners.map(p => (
                  <div key={p.id} className="flex items-center justify-center h-16 px-6 bg-surface-container-low rounded-xl border border-outline-variant">
                    {p.logo_url ? (
                      <img src={p.logo_url} alt={p.name} className="max-h-10 max-w-32 object-contain" />
                    ) : (
                      <span className="text-sm font-medium text-on-surface-variant">{p.name}</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link href="/partners" className="text-primary font-medium hover:underline">
                  View all partners →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="py-16 bg-primary-container">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl font-bold text-on-primary-container mb-4">Ready to Start Your Fitness Journey?</h2>
            <p className="text-on-primary-container/70 text-lg mb-8">
              Connect with our team to find the right programme, register for an event, or bring wellness to your workplace.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors">
                Get in Touch
              </Link>
              <Link href="/programmes" className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/5 transition-colors">
                Browse Programmes
              </Link>
            </div>
          </div>
        </section>

      </main>
      <PublicFooter />
    </div>
  )
}
