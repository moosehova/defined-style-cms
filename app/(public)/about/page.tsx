import sql from '@/lib/db'

interface StaffMember {
  id: number; name: string; role: string; bio?: string; image_url?: string
}

async function getStaff(): Promise<StaffMember[]> {
  try {
    return await sql`SELECT * FROM staff WHERE active=true ORDER BY sort_order ASC, id ASC` as StaffMember[]
  } catch {
    return []
  }
}

export const metadata = { title: 'About Us — Defined Style Fitness' }

export default async function AboutPage() {
  const staff = await getStaff()

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Defined Style</h1>
            <p className="text-xl text-on-primary/80">
              Building a healthier, stronger Zambia — one community at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-on-surface mb-6">Our Mission</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                Defined Style Health &amp; Fitness Zambia exists to make professional fitness accessible to every Zambian. Through community events, structured programmes, and corporate wellness partnerships, we inspire lasting lifestyle change.
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                Founded with a passion for movement and community, we have grown from a small aerobics group into one of Zambia&apos;s most recognised fitness brands — running marathons, the Aerobics Mania Series, and corporate health programmes across the country.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'favorite', label: 'Health First', desc: 'Putting community wellbeing at the core of everything we do' },
                { icon: 'groups', label: 'Inclusive Community', desc: 'Welcoming all fitness levels, backgrounds, and goals' },
                { icon: 'military_tech', label: 'Excellence', desc: 'Delivering world-class events and expert-led programmes' },
                { icon: 'eco', label: 'Sustainability', desc: 'Creating lasting habits, not quick fixes' },
              ].map(v => (
                <div key={v.label} className="bg-surface-container-low rounded-xl p-5 border border-outline-variant">
                  <span className="material-symbols-outlined text-2xl text-primary mb-3">{v.icon}</span>
                  <h3 className="font-semibold text-on-surface mb-1">{v.label}</h3>
                  <p className="text-sm text-on-surface-variant">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="material-symbols-outlined text-4xl text-primary mb-4">visibility</span>
          <h2 className="text-2xl font-bold text-on-surface mb-4">Our Vision</h2>
          <p className="text-xl text-on-surface-variant leading-relaxed">
            &ldquo;To be the leading health and fitness movement in Sub-Saharan Africa — transforming lives through community, education, and elite-level programming.&rdquo;
          </p>
        </div>
      </section>

      {/* Team */}
      {staff.length > 0 && (
        <section className="py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-on-surface">Meet the Team</h2>
              <p className="text-on-surface-variant mt-2">The dedicated professionals behind Defined Style</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {staff.map(member => (
                <div key={member.id} className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant text-center">
                  <div className="h-48 bg-primary/10">
                    {member.image_url ? (
                      <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-5xl text-primary/30">person</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-on-surface text-lg">{member.name}</h3>
                    <p className="text-primary text-sm font-medium mt-1">{member.role}</p>
                    {member.bio && <p className="text-on-surface-variant text-sm mt-3 leading-relaxed">{member.bio}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="py-16 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '10+', label: 'Years Active' },
              { value: '5,000+', label: 'Members Served' },
              { value: '50+', label: 'Annual Events' },
              { value: '20+', label: 'Corporate Partners' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-4xl font-bold mb-2">{s.value}</div>
                <div className="text-on-primary/70 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
