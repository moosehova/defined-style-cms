import type { Metadata } from 'next'
import Link from 'next/link'
import sql from '@/lib/db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Our Programmes — Defined Style Health & Fitness Zambia',
  description: "Explore professional corporate wellness, public workouts, marathons, and Aerobics Mania sessions.",
}

type DbProgramme = {
  id: number
  name: string
  description: string | null
  full_description: string | null
  type: string
  slug: string | null
  schedule: string | null
  price: string | null
  capacity: number | null
  active: boolean
  image_url: string | null
}

const typeConfig: Record<string, { icon: string; badge: string; iconColor: string; tags: string[]; href: string }> = {
  flagship: { icon: 'sports_gymnastics', badge: 'Flagship', iconColor: 'bg-primary text-on-primary', tags: ['Public', 'Aerobics Mania'], href: '/aerobics-mania' },
  enterprise: { icon: 'corporate_fare', badge: 'Corporate', iconColor: 'bg-secondary-container text-on-secondary-container', tags: ['Corporate', 'Wellness'], href: '/corporate-wellness' },
  endurance: { icon: 'sprint', badge: 'Race', iconColor: 'bg-surface-container-highest text-on-surface', tags: ['Community', 'Endurance'], href: '/events' },
  civic: { icon: 'volunteer_activism', badge: 'Free', iconColor: 'bg-primary-fixed text-on-primary-fixed', tags: ['Community', 'Outreach'], href: '/about' },
  youth: { icon: 'star', badge: 'Youth', iconColor: 'bg-tertiary-fixed text-on-tertiary-fixed', tags: ['Youth', 'High Performance'], href: '/contact' },
}

const fallbackProgrammes = [
  {
    badge: 'Flagship', freq: 'Weekly', price: 'ZMW 50',
    title: 'Aerobics Mania Public Sessions',
    desc: 'High-energy community aerobics sessions led by certified instructors. Open to all fitness levels across Lusaka and provincial hubs.',
    icon: 'sports_gymnastics', iconColor: 'bg-primary text-on-primary',
    tags: ['Public', 'Aerobics Mania'],
    cta: 'Join a Session', href: '/contact',
    image_url: null,
  },
  {
    badge: 'Corporate', freq: 'On-site', price: 'Custom',
    title: 'Corporate Wellness Retainer',
    desc: 'Structured on-campus fitness programmes tailored to your workforce — group aerobics, ergonomic screenings, and health diagnostics.',
    icon: 'corporate_fare', iconColor: 'bg-secondary-container text-on-secondary-container',
    tags: ['Corporate', 'Wellness'],
    cta: 'Request Proposal', href: '/corporate-wellness',
    image_url: null,
  },
  {
    badge: 'Quarterly', freq: 'Massive Event', price: 'K150',
    title: 'Aerobics Mania Series',
    desc: "Zambia's biggest mass fitness festival — thousands of participants moving together in stadiums and open-air arenas.",
    icon: 'stadium', iconColor: 'bg-tertiary-fixed text-on-tertiary-fixed',
    tags: ['Community', 'Flagship'],
    cta: 'View Events', href: '/aerobics-mania',
    image_url: null,
  },
  {
    badge: 'Race', freq: 'Lusaka Circuit', price: 'K200',
    title: 'Marathons & Running Events',
    desc: 'Supported community races from 5K fun runs to half-marathons. Join thousands of Zambian runners on the circuit.',
    icon: 'sprint', iconColor: 'bg-surface-container-highest text-on-surface',
    tags: ['Community', 'Endurance'],
    cta: 'View Races', href: '/events',
    image_url: null,
  },
  {
    badge: 'Free', freq: 'Provincial', price: 'Free',
    title: 'Community Outreach Sessions',
    desc: "Free open-air bootcamps delivered to underserved communities across Zambia's 10 provinces — no equipment needed.",
    icon: 'volunteer_activism', iconColor: 'bg-primary-fixed text-on-primary-fixed',
    tags: ['Community', 'Outreach'],
    cta: 'Learn More', href: '/about',
    image_url: null,
  },
  {
    badge: 'Custom', freq: 'On Demand', price: 'Custom',
    title: 'Special Activations',
    desc: 'Bespoke fitness activations for brand events, product launches, and institutional wellness days. Nationwide deployment.',
    icon: 'star', iconColor: 'bg-secondary-container text-on-secondary-container',
    tags: ['Corporate', 'Events'],
    cta: 'Get a Quote', href: '/contact',
    image_url: null,
  },
]

async function getProgrammes() {
  try {
    const rows = await sql`SELECT * FROM programmes WHERE active=true ORDER BY sort_order ASC, id ASC` as DbProgramme[]
    return rows
  } catch {
    return []
  }
}

export default async function ProgrammesPage() {
  const dbProgrammes = await getProgrammes()
  const cfg = typeConfig
  const programmes = dbProgrammes.length > 0
    ? dbProgrammes.map(p => {
        const c = cfg[p.type] ?? { icon: 'fitness_center', badge: p.type, iconColor: 'bg-primary text-on-primary', tags: [], href: '/contact' }
        return {
          badge: c.badge,
          freq: p.schedule ?? '',
          price: p.price ?? 'Custom',
          title: p.name,
          desc: p.description ?? '',
          icon: c.icon,
          iconColor: c.iconColor,
          tags: c.tags,
          cta: 'Learn More',
          href: p.slug ? `/${p.slug}` : c.href,
          image_url: p.image_url,
        }
      })
    : fallbackProgrammes

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <div className="relative w-full max-w-[1280px] mx-auto px-margin-lg pt-space-xl overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-primary-fixed-dim/30 blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-tertiary-fixed/30 blur-3xl pointer-events-none -z-10" />

        <section className="flex flex-col md:flex-row md:items-end justify-between gap-space-xl pb-space-xl">
          <div className="flex flex-col max-w-3xl">
            <div className="inline-flex items-center gap-space-xs self-start px-space-md py-1 rounded-full bg-secondary-container text-on-secondary-fixed mb-space-md">
              <span className="material-symbols-outlined text-[18px] text-primary">verified</span>
              <span className="font-label-md text-label-md tracking-wider uppercase">Zambia&apos;s Premier Vitality Collective</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg sm:text-[44px] sm:leading-[52px] text-on-surface tracking-tight font-semibold">
              Our Fitness Programmes
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-md max-w-2xl leading-relaxed">
              Explore professional corporate wellness, public workouts, marathons, and Aerobics Mania sessions designed for all fitness levels across Zambia.
            </p>
            <div className="mt-space-lg flex flex-wrap items-center gap-space-md">
              <Link href="/contact" className="inline-flex items-center gap-space-sm h-11 px-space-lg rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary-container transition-all">
                <span>Request Proposal</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link href="/events" className="inline-flex items-center gap-space-sm h-11 px-space-lg rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-[18px]">event</span>
                <span>View Calendar</span>
              </Link>
            </div>
          </div>
          {/* Quick Metrics */}
          <div className="flex items-center gap-space-lg bg-surface-container-low p-space-lg rounded-2xl shrink-0 shadow-sm">
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md font-semibold text-primary">12k+</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">Active Participants</span>
            </div>
            <div className="w-px h-10 bg-outline-variant" />
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md font-semibold text-tertiary">98%</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">Corporate Retention</span>
            </div>
            <div className="w-px h-10 bg-outline-variant" />
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md font-semibold text-on-surface">100%</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">Certified Leads</span>
            </div>
          </div>
        </section>

        {/* Programme Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg pb-space-xl">
          {programmes.map((prog, i) => (
            <div key={`${prog.title}-${i}`} className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-outline-variant/20">
              <div className="relative h-52 w-full overflow-hidden bg-surface-container-high flex items-center justify-center">
                {prog.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={prog.image_url} alt={prog.title} className="w-full h-full object-cover" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                    <span className="material-symbols-outlined text-7xl text-primary/20">{prog.icon}</span>
                  </>
                )}
                <div className="absolute top-space-md left-space-md flex gap-space-xs z-10">
                  <span className="px-space-sm py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm font-semibold uppercase">{prog.badge}</span>
                  {prog.freq && <span className="px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur text-on-surface font-label-sm text-label-sm">{prog.freq}</span>}
                </div>
                <div className="absolute bottom-space-md right-space-md px-space-md py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-title-sm text-title-sm font-bold shadow-sm z-10">
                  {prog.price}
                </div>
              </div>
              <div className="p-space-lg flex flex-col flex-1 gap-space-sm">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${prog.iconColor}`}>
                  <span className="material-symbols-outlined text-xl">{prog.icon}</span>
                </div>
                <h3 className="font-title-lg text-title-lg font-semibold text-on-surface">{prog.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed flex-1">{prog.desc}</p>
                <div className="flex flex-wrap gap-space-xs pt-space-xs">
                  {prog.tags.map(t => (
                    <span key={t} className="font-label-sm text-label-sm px-2 py-1 rounded-full bg-surface-container text-on-surface-variant">{t}</span>
                  ))}
                </div>
                <Link href={prog.href} className="mt-space-sm inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:gap-space-sm transition-all">
                  {prog.cta}
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* CTA */}
      <section className="w-full max-w-[1280px] mx-auto px-margin-lg pb-space-xl">
        <div className="bg-primary text-on-primary rounded-3xl p-space-lg shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline-md text-headline-md font-bold text-white leading-tight">
              Ready to Start Your Fitness Journey?
            </h2>
            <p className="font-body-md text-body-md text-white/90 mt-space-xs">
              Whether individual or corporate, we have a programme designed for your goals.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-sm shrink-0">
            <Link href="/contact" className="px-7 h-12 rounded-full bg-white text-primary font-label-lg text-label-lg font-bold hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center gap-2">
              Book a Session
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
