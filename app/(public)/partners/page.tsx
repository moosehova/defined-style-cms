import type { Metadata } from 'next'
import Link from 'next/link'
import sql from '@/lib/db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Partners & Sponsors — Defined Style Health & Fitness Zambia',
  description: "Our corporate partners and sponsors who help power Zambia's premier fitness movement.",
}

type DbPartner = {
  id: number
  name: string
  tier: string
  logo_url: string | null
  website: string | null
  active: boolean
  sort_order: number
}

const tierLabel: Record<string, string> = {
  institutional: 'Platinum',
  corporate: 'Gold',
  community: 'Community',
}

const tierColors: Record<string, string> = {
  Platinum: 'bg-primary text-on-primary',
  Gold: 'bg-tertiary-fixed text-on-tertiary-fixed',
  Silver: 'bg-surface-container-highest text-on-surface',
  Community: 'bg-secondary-container text-on-secondary-container',
  institutional: 'bg-primary text-on-primary',
  corporate: 'bg-tertiary-fixed text-on-tertiary-fixed',
}

const fallbackPartners = [
  { name: 'ABSA', tier: 'Platinum', sector: 'Banking & Finance', logo_url: null, website: null },
  { name: 'First Quantum Minerals', tier: 'Platinum', sector: 'Mining', logo_url: null, website: null },
  { name: 'NatSave', tier: 'Gold', sector: 'Financial Services', logo_url: null, website: null },
  { name: 'BigTree', tier: 'Gold', sector: 'Retail', logo_url: null, website: null },
  { name: 'Novare Great North', tier: 'Gold', sector: 'Real Estate', logo_url: null, website: null },
  { name: 'ZICA', tier: 'Silver', sector: 'Professional Services', logo_url: null, website: null },
  { name: 'ZAMRA', tier: 'Silver', sector: 'Regulatory', logo_url: null, website: null },
  { name: 'Manda Hill', tier: 'Silver', sector: 'Retail / Shopping', logo_url: null, website: null },
  { name: 'Garden City', tier: 'Silver', sector: 'Retail / Shopping', logo_url: null, website: null },
  { name: 'FAO', tier: 'Community', sector: 'International Organization', logo_url: null, website: null },
  { name: 'Civil Aviation Authority', tier: 'Community', sector: 'Government', logo_url: null, website: null },
  { name: 'FIT by Vatra', tier: 'Community', sector: 'Fitness', logo_url: '/images/fit_by_vatra.png', website: null },
  { name: 'Vatra Fitness', tier: 'Community', sector: 'Fitness', logo_url: '/images/vatra_fitness.png', website: null },
  { name: 'KIT', tier: 'Community', sector: 'Education', logo_url: null, website: null },
  { name: 'LAMU', tier: 'Community', sector: 'Education', logo_url: null, website: null },
  { name: 'UNZA', tier: 'Community', sector: 'University', logo_url: null, website: null },
]

const partnershipTiers = [
  {
    tier: 'Platinum Partner', icon: 'workspace_premium', color: 'bg-primary text-on-primary',
    desc: 'Premier brand visibility across all national events, exclusive wellness retainers, and co-branded campaigns.',
    benefits: ['Logo on all event materials', 'Dedicated corporate wellness sessions', 'Named stage at flagship events', 'Media mentions & press coverage'],
  },
  {
    tier: 'Gold Sponsor', icon: 'star', color: 'bg-tertiary-fixed text-on-tertiary-fixed',
    desc: 'Strong brand presence at regional events and access to wellness programme partnerships.',
    benefits: ['Logo on regional event materials', 'Preferred corporate wellness rates', 'Social media mentions', 'Invitation to networking events'],
  },
  {
    tier: 'Community Partner', icon: 'diversity_3', color: 'bg-secondary-container text-on-secondary-container',
    desc: 'Support our community outreach programmes and gain goodwill branding in provincial activations.',
    benefits: ['Community event visibility', 'CSR campaign alignment', 'Newsletter features', 'Community session sponsorship'],
  },
]

async function getPartners() {
  try {
    const rows = await sql`SELECT * FROM partners WHERE active=true ORDER BY sort_order ASC, id ASC` as DbPartner[]
    return rows
  } catch {
    return []
  }
}

export default async function PartnersPage() {
  const dbPartners = await getPartners()
  const partners = dbPartners.length > 0
    ? dbPartners.map(p => ({
        name: p.name,
        tier: tierLabel[p.tier] ?? p.tier,
        sector: '',
        logo_url: p.logo_url,
        website: p.website,
      }))
    : fallbackPartners

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-space-xl border-b border-outline-variant/20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg text-center relative z-10">
          <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-highest text-primary font-label-md text-label-md uppercase tracking-wider mb-space-sm">
            <span className="material-symbols-outlined text-sm">handshake</span>
            <span>Partners &amp; Sponsors</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg lg:text-[42px] lg:leading-[50px] font-bold text-on-surface tracking-tight max-w-3xl mx-auto">
            Powering Zambia&apos;s Fitness Movement Together
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl mx-auto">
            Our partners and sponsors make it possible to bring free and affordable fitness to communities across Zambia. Join {partners.length > 0 ? `${partners.length}+` : '120+'} organizations supporting the movement.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
          {[
            { stat: '120+', label: 'Active Partners', icon: 'handshake' },
            { stat: '10', label: 'Industry Sectors', icon: 'business_center' },
            { stat: '45k+', label: 'People Reached', icon: 'groups' },
            { stat: '12+', label: 'Years of Collaboration', icon: 'calendar_today' },
          ].map(s => (
            <div key={s.label} className="bg-surface-container-low rounded-2xl p-space-md shadow-sm flex flex-col gap-space-xs">
              <span className="material-symbols-outlined text-primary text-2xl">{s.icon}</span>
              <span className="font-headline-sm text-headline-sm font-bold text-on-surface">{s.stat}</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Grid */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="mb-space-lg">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Our Network</span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">Partner Organizations</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-space-md">
          {partners.map((p, i) => (
            <div key={`${p.name}-${i}`} className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm border border-outline-variant/20 flex flex-col gap-space-xs hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center overflow-hidden">
                  {p.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.logo_url} alt={p.name} style={{ maxHeight: '32px', maxWidth: '32px', objectFit: 'contain' }} />
                  ) : (
                    <span className="material-symbols-outlined text-primary text-xl">business</span>
                  )}
                </div>
                <span className={`font-label-sm text-label-sm px-2 py-0.5 rounded-full text-xs ${tierColors[p.tier] ?? 'bg-surface-container text-on-surface-variant'}`}>{p.tier}</span>
              </div>
              <h3 className="font-title-sm text-title-sm font-semibold text-on-surface mt-space-xs">{p.name}</h3>
              {p.sector && <p className="font-body-sm text-body-sm text-on-surface-variant">{p.sector}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Partnership Tiers */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg">
          <div className="text-center mb-space-xl">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Become a Partner</span>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">Partnership Tiers</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-2xl mx-auto">Support Zambia&apos;s largest fitness movement and gain meaningful brand exposure across our network.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {partnershipTiers.map(tier => (
              <div key={tier.tier} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20 flex flex-col gap-space-md">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tier.color}`}>
                  <span className="material-symbols-outlined text-2xl">{tier.icon}</span>
                </div>
                <h3 className="font-title-lg text-title-lg font-semibold text-on-surface">{tier.tier}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{tier.desc}</p>
                <ul className="space-y-space-xs">
                  {tier.benefits.map(b => (
                    <li key={b} className="flex items-start gap-space-xs">
                      <span className="material-symbols-outlined text-primary text-base mt-0.5 shrink-0">check_circle</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">{b}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-auto inline-flex items-center justify-center h-10 px-space-md rounded-full border border-primary text-primary font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-colors">
                  Enquire Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="bg-primary text-on-primary rounded-3xl p-space-lg shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline-md text-headline-md font-bold text-white leading-tight">
              Partner With the Movement.
            </h2>
            <p className="font-body-md text-body-md text-white/90 mt-space-xs">
              Join 120+ organizations making a difference in Zambia&apos;s health and fitness landscape.
            </p>
          </div>
          <div className="relative z-10 flex items-center gap-space-sm shrink-0">
            <Link href="/contact" className="px-7 h-12 rounded-full bg-white text-primary font-label-lg text-label-lg font-bold hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
