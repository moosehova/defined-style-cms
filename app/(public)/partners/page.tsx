import sql from '@/lib/db'
import Link from 'next/link'

interface Partner {
  id: number; name: string; tier: string; logo_url?: string; website?: string
}

async function getPartners(): Promise<Partner[]> {
  try {
    return await sql`SELECT * FROM partners WHERE active=true ORDER BY sort_order ASC, id ASC` as Partner[]
  } catch {
    return []
  }
}

export const metadata = { title: 'Partners & Sponsors — Defined Style Fitness' }

const tierOrder = ['title_sponsor', 'gold_partner', 'community_partner', 'facility_partner']
const tierLabels: Record<string, string> = {
  title_sponsor: 'Title Sponsor',
  gold_partner: 'Gold Partner',
  community_partner: 'Community Partner',
  facility_partner: 'Facility Partner',
}

export default async function PartnersPage() {
  const partners = await getPartners()

  const grouped = tierOrder.reduce<Record<string, Partner[]>>((acc, tier) => {
    const inTier = partners.filter(p => p.tier === tier)
    if (inTier.length > 0) acc[tier] = inTier
    return acc
  }, {})

  const otherTiers = Array.from(new Set(partners.map(p => p.tier))).filter(t => !tierOrder.includes(t))
  otherTiers.forEach(tier => {
    const inTier = partners.filter(p => p.tier === tier)
    if (inTier.length > 0) grouped[tier] = inTier
  })

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Partners &amp; Sponsors</h1>
            <p className="text-xl text-on-primary/80">
              Organisations and businesses that believe in a healthier Zambia — making our events and programmes possible.
            </p>
          </div>
        </div>
      </section>

      {/* Partners by tier */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {Object.keys(grouped).length > 0 ? (
            <div className="space-y-16">
              {Object.entries(grouped).map(([tier, tierPartners]) => (
                <div key={tier}>
                  <div className="flex items-center gap-3 mb-8">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      tier === 'title_sponsor' ? 'bg-warning text-on-surface' :
                      tier === 'gold_partner' ? 'bg-primary/20 text-primary' :
                      'bg-surface-container text-on-surface-variant'
                    }`}>
                      {tierLabels[tier] || tier.replace(/_/g, ' ')}
                    </span>
                    <span className="text-sm text-on-surface-variant">{tierPartners.length} partner{tierPartners.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className={`grid gap-6 ${
                    tier === 'title_sponsor' ? 'grid-cols-1 sm:grid-cols-2' :
                    tier === 'gold_partner' ? 'grid-cols-2 md:grid-cols-3' :
                    'grid-cols-2 md:grid-cols-4'
                  }`}>
                    {tierPartners.map(p => (
                      <div key={p.id} className="group bg-white rounded-xl border border-outline-variant hover:border-primary/30 hover:shadow-md transition-all overflow-hidden">
                        <div className={`bg-surface-container-low flex items-center justify-center ${
                          tier === 'title_sponsor' ? 'h-32' : 'h-24'
                        }`}>
                          {p.logo_url ? (
                            <img src={p.logo_url} alt={p.name} className="max-h-20 max-w-full object-contain px-4" />
                          ) : (
                            <span className="text-sm font-semibold text-on-surface-variant px-4 text-center">{p.name}</span>
                          )}
                        </div>
                        <div className="p-4 border-t border-outline-variant">
                          <p className="font-medium text-on-surface text-sm">{p.name}</p>
                          {p.website && (
                            <a href={p.website} target="_blank" rel="noopener noreferrer"
                              className="text-xs text-primary hover:underline mt-1 flex items-center gap-1">
                              <span className="material-symbols-outlined text-xs">open_in_new</span>
                              Visit website
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 text-on-surface-variant">
              <span className="material-symbols-outlined text-6xl mb-4 opacity-30">handshake</span>
              <p className="text-xl">Partner information coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* Become a partner */}
      <section className="py-16 bg-primary-container">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-bold text-on-primary-container mb-4">Become a Partner</h2>
              <p className="text-on-primary-container/70 leading-relaxed mb-4">
                Partner with Defined Style to reach Zambia&apos;s health-conscious community. Our events attract thousands of engaged participants across age groups and industries.
              </p>
              <ul className="space-y-2">
                {['Massive brand visibility', 'Targeted health-focused audience', 'Community goodwill', 'Event co-branding opportunities'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-on-primary-container/70">
                    <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center lg:text-right">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-on-primary font-semibold rounded-full hover:bg-primary/90 transition-colors">
                <span className="material-symbols-outlined text-xl">handshake</span>
                Partner with Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
