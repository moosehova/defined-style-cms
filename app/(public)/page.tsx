import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import sql from '@/lib/db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Defined Style Health & Fitness Zambia',
  description: "Zambia's Premier Wellness Institutional Network — building a healthier, fitter and more active Zambia.",
}

type DbPartner = { id: number; name: string; tier: string; logo_url: string | null; website: string | null; active: boolean; sort_order: number }

async function getPartners() {
  try {
    const rows = await sql`SELECT * FROM partners WHERE active=true ORDER BY sort_order ASC, id ASC` as DbPartner[]
    return rows
  } catch { return [] }
}

async function getHomepageContent() {
  try {
    const rows = await sql`SELECT section, content FROM homepage_content ORDER BY id` as { section: string; content: unknown }[]
    const data: Record<string, unknown> = {}
    for (const r of rows) data[r.section] = r.content
    return data
  } catch { return {} }
}

const staticPartners: { name: string; logo?: string; logoW?: number; logoH?: number }[] = [
  { name: 'ABSA', logo: '/images/absa.svg', logoW: 80, logoH: 32 },
  { name: 'First Quantum' },
  { name: 'NatSave' },
  { name: 'BigTree', logo: '/images/bigtree.svg', logoW: 90, logoH: 32 },
  { name: 'Novare Great North' },
  { name: 'ZICA' },
  { name: 'ZAMRA' },
  { name: 'Manda Hill' },
  { name: 'Garden City' },
  { name: 'FAO' },
  { name: 'Civil Aviation' },
  { name: 'FIT by Vatra', logo: '/images/fit_by_vatra.png', logoW: 90, logoH: 36 },
  { name: 'Vatra Fitness', logo: '/images/vatra_fitness.png', logoW: 90, logoH: 36 },
  { name: 'KIT' },
  { name: 'LAMU' },
  { name: 'UNZA' },
]

const impactPillars = [
  { icon: 'groups', title: 'Public Fitness Sessions', tag: 'Community', price: 'Free', freq: 'Sat & Sun · Bi-weekly', color: 'bg-primary-fixed text-on-primary-fixed' },
  { icon: 'corporate_fare', title: 'Corporate Wellness', tag: 'Corporate', price: 'Custom', freq: 'Tailored Retainers', color: 'bg-secondary-container text-on-secondary-container' },
  { icon: 'sports_gymnastics', title: 'Aerobics Mania Series', tag: 'Community', price: 'K150', freq: 'Quarterly Massive', color: 'bg-tertiary-fixed text-on-tertiary-fixed' },
  { icon: 'sprint', title: 'Marathons & Running', tag: 'Community', price: 'K200', freq: 'Lusaka Running Circuit', color: 'bg-surface-container-highest text-on-surface' },
  { icon: 'volunteer_activism', title: 'Community Outreach', tag: 'Community', price: 'Free', freq: 'Provincial Centers', color: 'bg-primary-fixed text-on-primary-fixed' },
  { icon: 'star', title: 'Special Activations', tag: 'Corporate', price: 'Custom', freq: 'On Demand', color: 'bg-secondary-container text-on-secondary-container' },
]

export default async function HomePage() {
  const [dbPartners, cms] = await Promise.all([getPartners(), getHomepageContent()])
  // Build partners list: DB rows take priority over static list
  const partners: { name: string; logo?: string; logoW?: number; logoH?: number }[] = dbPartners.length > 0
    ? dbPartners.map(p => ({ name: p.name, logo: p.logo_url ?? undefined }))
    : staticPartners

  // Pull CMS overrides (fall back to hardcoded strings if not set)
  const hero = (cms.hero as Record<string, string> | undefined) ?? {}
  const heroHeading = hero.heading ?? 'Building a healthier, fitter and more active Zambia.'
  const heroSubheading = hero.subheading ?? "Defined Style Health & Fitness Zambia leads the nation's largest structured aerobics movement, corporate wellness programmes, and community fitness activations — across all ten provinces."
  const ctaSection = (cms.cta as Record<string, string> | undefined) ?? {}
  const ctaHeading = ctaSection.heading ?? 'Your health is your greatest investment.'
  const ctaSubheading = ctaSection.subheading ?? "Join Zambia's leading fitness movement. Whether you're an individual or an organization — our trainers are ready."

  return (
    <main className="w-full pt-20 bg-surface">
      {/* Hero */}
      <section className="relative w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-gutter-lg items-center">
          {/* Left col */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-space-md z-10">
            <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined text-base">vital_signs</span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider">Zambia&apos;s Premier Wellness Institutional Network</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg lg:text-[48px] lg:leading-[56px] text-on-surface tracking-tight font-bold">
              {heroHeading.replace(' Zambia.', '')} <span className="text-primary">Zambia.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              {heroSubheading}
            </p>
            <div className="pt-space-sm flex flex-wrap items-center gap-space-md">
              <Link href="/contact" className="inline-flex items-center justify-center h-12 px-space-lg rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all group">
                <span>Join the Movement</span>
                <span className="material-symbols-outlined ml-space-xs transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
              <Link href="/programmes" className="inline-flex items-center justify-center h-12 px-space-lg rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-variant transition-colors">
                Explore Programmes
              </Link>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-space-md pt-space-lg w-full max-w-lg">
              {[
                { stat: '12+', label: 'Years of Impact' },
                { stat: '45k+', label: 'Active Participants' },
                { stat: '120+', label: 'Corporate Partners' },
              ].map(s => (
                <div key={s.label} className="p-space-sm rounded-xl bg-surface-container-low">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold block">{s.stat}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right col */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-surface-container-high flex items-center justify-center">
              <Image
                src="/images/hero-aerobics.png"
                alt="Aerobics Mania — Zambia's largest fitness community"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent" />
              {/* Event badge */}
              <div className="absolute bottom-space-md left-space-md right-space-md p-space-md rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md text-on-surface shadow-md">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                    <span className="material-symbols-outlined text-xl">sports_gymnastics</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-title-sm text-title-sm font-semibold truncate">Aerobics Mania Lusaka</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Saturday 06:30 AM · OYDC Stadium · Free Entry</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden sm:flex absolute -top-4 -right-4 p-space-sm rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed shadow-md items-center gap-space-xs">
              <span className="material-symbols-outlined">bolt</span>
              <span className="font-label-md text-label-md font-semibold">Since 2013</span>
            </div>
          </div>
        </div>
      </section>

      {/* Partner marquee */}
      <section className="w-full bg-surface-container-low py-space-lg overflow-hidden">
        <div className="mb-space-sm text-center">
          <span className="font-label-sm text-label-sm text-outline uppercase tracking-widest">Our Partners &amp; Sponsors</span>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-space-xl animate-partner-marquee" style={{ width: 'max-content' }}>
            {[...partners, ...partners].map((p, i) => (

              <div key={i} className="flex items-center justify-center px-space-lg py-space-sm bg-surface-container-lowest rounded-xl shadow-sm shrink-0 min-w-[100px]">
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logo} alt={p.name} style={{ maxHeight: '36px', width: 'auto', maxWidth: '100px' }} />
                ) : (
                  <span className="font-label-lg text-label-lg text-on-surface-variant whitespace-nowrap">{p.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Pillars */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="text-center mb-space-xl">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Comprehensive Movement &amp; Vitality Disciplines</span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-2">Impact Pillars</h2>
          <div className="flex items-center justify-center gap-space-sm mt-space-md flex-wrap">
            {['All Disciplines', 'Corporate', 'Community'].map((f, i) => (
              <span key={f} className={`h-8 px-space-md rounded-lg font-label-md text-label-md inline-flex items-center ${i === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'}`}>
                {f}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {impactPillars.map(p => (
            <div key={p.title} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all border border-outline-variant/20 flex flex-col gap-space-sm">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${p.color}`}>
                <span className="material-symbols-outlined text-2xl">{p.icon}</span>
              </div>
              <div>
                <h3 className="font-title-md text-title-md font-semibold text-on-surface">{p.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{p.freq}</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-space-sm">
                <span className="font-label-sm text-label-sm px-2 py-1 rounded-full bg-surface-container text-on-surface-variant">{p.tag}</span>
                <span className="font-title-sm text-title-sm font-bold text-primary">{p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Heritage / Editorial */}
      <section className="w-full bg-surface-container py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl bg-surface-container-high aspect-[3/4] flex items-center justify-center">
                <Image
                  src="/images/founder-portrait.jpg"
                  alt="Makungo Muyembe — Founder & Lead Aerobics Master"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-space-lg text-inverse-on-surface">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed-dim">Founder &amp; Lead Aerobics Master</span>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-inverse-on-surface">Makungo Muyembe</h3>
                  <p className="font-body-sm text-body-sm text-inverse-on-surface/80">&quot;The Fitness Cyborg&quot; · Pioneer of Aerobics Mania</p>
                </div>
                <div className="absolute top-space-md left-space-md px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur font-label-sm text-label-sm text-on-surface shadow-sm">
                  Lusaka Headquarters
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col space-y-space-md">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">Our Heritage</span>
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
                Fitness that brings people together
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Since 2013, Defined Style has grown from a modest community aerobics gathering into Zambia&apos;s leading fitness institution — serving corporates, communities, and competitive athletes across all 10 provinces.
              </p>
              <div className="space-y-space-sm pt-space-xs">
                {[
                  { icon: 'workspace_premium', title: 'Structured Excellence', desc: 'Evidence-based programmes designed by certified professionals for measurable health outcomes.' },
                  { icon: 'analytics', title: 'Proven Impact', desc: '45,000+ active participants and 120+ corporate partners trust the Defined Style methodology.' },
                  { icon: 'diversity_3', title: 'Inclusive Community', desc: 'From free open-air aerobics to executive wellness retainers — fitness for everyone, everywhere.' },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-space-md p-space-md rounded-2xl bg-surface-container-lowest shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-title-sm text-title-sm font-semibold text-on-surface">{item.title}</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div
          className="relative rounded-3xl overflow-hidden p-space-lg md:p-12 shadow-lg text-center"
          style={{ background: 'linear-gradient(135deg, rgb(30,58,138) 0%, rgb(29,78,216) 100%)' }}
        >
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center space-y-space-md">
            <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-white/15 text-white">
              <span className="material-symbols-outlined text-sm">fitness_center</span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">Start Your Transformation</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg lg:text-[40px] lg:leading-[48px] font-bold text-white tracking-tight">
              {ctaHeading}
            </h2>
            <p className="font-body-lg text-body-lg text-white/80 max-w-xl">
              {ctaSubheading}
            </p>
            <div className="pt-space-md flex flex-wrap items-center justify-center gap-space-md">
              <Link href="/contact" className="inline-flex items-center justify-center h-12 px-space-xl rounded-full bg-white text-primary font-label-lg text-label-lg shadow-md hover:bg-slate-100 transition-all">
                Join the Movement
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center h-12 px-space-xl rounded-full border border-white/40 text-white font-label-lg text-label-lg hover:bg-white/10 transition-all">
                Work With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
