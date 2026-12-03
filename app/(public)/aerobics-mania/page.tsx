import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aerobics Mania Series — Defined Style Health & Fitness Zambia',
  description: "Zambia's biggest mass fitness festival — thousands of participants moving together.",
}

const sessions = [
  { city: 'Lusaka', venue: 'OYDC Stadium', time: '06:30 AM', day: 'Saturday', price: 'Free', status: 'active' },
  { city: 'Ndola', venue: 'Arthur Davies Stadium', time: '07:00 AM', day: 'Sunday', price: 'Free', status: 'active' },
  { city: 'Kitwe', venue: 'Kitwe City Center', time: '07:00 AM', day: 'Saturday', price: 'Free', status: 'upcoming' },
  { city: 'Livingstone', venue: 'Livingstone Sports Complex', time: '07:00 AM', day: 'Sunday', price: 'Free', status: 'upcoming' },
  { city: 'Solwezi', venue: 'Solwezi Municipal Grounds', time: '07:30 AM', day: 'Saturday', price: 'Free', status: 'upcoming' },
  { city: 'Chipata', venue: 'Chipata City Stadium', time: '07:30 AM', day: 'Sunday', price: 'Free', status: 'upcoming' },
]

export default function AerobicsManiaPage() {
  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <section className="relative w-full overflow-hidden py-space-xl" style={{ background: 'linear-gradient(135deg, rgb(30,58,138) 0%, rgb(29,78,216) 100%)' }}>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-7 flex flex-col space-y-space-md">
              <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-white/20 text-white self-start">
                <span className="material-symbols-outlined text-base">sports_gymnastics</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider">Zambia&apos;s Premier Mass Fitness Festival</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg lg:text-[48px] lg:leading-[56px] text-white font-bold tracking-tight">
                Aerobics Mania Series
              </h1>
              <p className="font-body-lg text-body-lg text-white/80 max-w-xl">
                High-energy aerobics sessions powered by African rhythms, certified instructors, and the collective energy of thousands of Zambian fitness enthusiasts. Join the movement — it&apos;s free.
              </p>
              <div className="flex flex-wrap gap-space-md pt-space-sm">
                <Link href="/contact" className="inline-flex items-center justify-center h-12 px-space-lg rounded-full bg-white text-primary font-label-lg text-label-lg shadow-md hover:bg-slate-100 transition-all">
                  Register Interest
                </Link>
                <Link href="#sessions" className="inline-flex items-center justify-center h-12 px-space-lg rounded-full border border-white/40 text-white font-label-lg text-label-lg hover:bg-white/10 transition-all">
                  View Sessions
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-space-md pt-space-lg">
                {[
                  { stat: 'Free', label: 'Entry for All' },
                  { stat: '45k+', label: 'Participants' },
                  { stat: '10', label: 'Provinces' },
                ].map(s => (
                  <div key={s.label} className="p-space-sm rounded-xl bg-white/10 backdrop-blur">
                    <span className="font-headline-sm text-headline-sm font-bold text-white block">{s.stat}</span>
                    <span className="font-label-sm text-label-sm text-white/70">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur flex items-center justify-center">
                <span className="material-symbols-outlined text-[120px] text-white/20">sports_gymnastics</span>
                <div className="absolute bottom-space-md left-space-md right-space-md p-space-md rounded-2xl bg-white/90 backdrop-blur text-on-surface shadow-md">
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                      <span className="material-symbols-outlined text-xl">location_on</span>
                    </div>
                    <div>
                      <p className="font-title-sm text-title-sm font-semibold">Next Session: Lusaka</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">OYDC Stadium · Saturday 06:30 AM · Free</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Aerobics Mania */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {[
              { icon: 'music_note', title: 'African Rhythms', desc: 'High-energy choreography set to contemporary Zambian and African music — no prior dance or fitness experience required.' },
              { icon: 'diversity_3', title: 'All Are Welcome', desc: 'From beginners to experienced athletes, Aerobics Mania sessions are designed to be inclusive, fun, and accessible to everyone.' },
              { icon: 'location_on', title: 'Nationwide Reach', desc: 'Sessions run across all 10 provinces of Zambia — from Lusaka stadiums to provincial sports centers in every region.' },
            ].map(item => (
              <div key={item.title} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-sm">
                <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <h3 className="font-title-md text-title-md font-semibold text-on-surface">{item.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sessions Grid */}
      <section id="sessions" className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="mb-space-lg">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Regular Sessions</span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">Sessions Across Zambia</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Exact dates are confirmed as sessions are scheduled. All regular sessions are free to attend.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {sessions.map(s => (
            <div key={s.city} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all border border-outline-variant/20 flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">location_on</span>
                </div>
                <span className={`font-label-sm text-label-sm px-2 py-1 rounded-full ${s.status === 'active' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'}`}>
                  {s.status === 'active' ? 'Active' : 'Upcoming'}
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg font-semibold text-on-surface">{s.city}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{s.venue}</p>
              <div className="flex items-center gap-space-sm pt-space-xs">
                <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                <span className="font-label-md text-label-md text-on-surface-variant">{s.day} · {s.time}</span>
              </div>
              <div className="flex items-center justify-between pt-space-xs">
                <span className="font-title-sm text-title-sm font-bold text-primary">{s.price}</span>
                <Link href="/contact" className="font-label-md text-label-md text-primary hover:underline inline-flex items-center gap-1">
                  Register Interest
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg pb-space-xl">
        <div className="bg-primary text-on-primary rounded-3xl p-space-lg shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline-md text-headline-md font-bold text-white leading-tight">
              Join the Aerobics Mania Movement.
            </h2>
            <p className="font-body-md text-body-md text-white/90 mt-space-xs">
              No equipment. No prior experience. Just show up in comfortable workout attire and move with Zambia.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-sm shrink-0">
            <Link href="/contact" className="px-7 h-12 rounded-full bg-white text-primary font-label-lg text-label-lg font-bold hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center gap-2">
              Get Notified
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
