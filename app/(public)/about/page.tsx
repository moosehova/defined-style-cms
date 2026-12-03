import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us — Defined Style Health & Fitness Zambia',
  description: 'Championing a culture of movement across Zambia since 2013.',
}

export default function AboutPage() {
  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <section className="relative w-full max-w-[1280px] mx-auto px-margin-lg py-space-xl lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-gutter-lg items-center">
          {/* Text col */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-space-md z-10">
            <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined text-base">verified</span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider">Pioneering Zambian Health &amp; Fitness</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg lg:text-[48px] lg:leading-[56px] text-on-surface tracking-tight font-bold">
              Championing a Culture of <span className="text-primary">Movement</span> Across Zambia
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Headquartered in Lusaka with nationwide operational reach, we build healthier workplaces and communities through structured kinetic conditioning, ergonomic corporate initiatives, and inclusive mass fitness.
            </p>
            <div className="pt-space-sm flex flex-wrap items-center gap-space-md">
              <Link href="/programmes" className="inline-flex items-center justify-center h-12 px-space-lg rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all group">
                <span>Explore Our Programmes</span>
                <span className="material-symbols-outlined ml-space-xs transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
              <Link href="/corporate-wellness" className="inline-flex items-center justify-center h-12 px-space-lg rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-variant transition-colors">
                Corporate Solutions
              </Link>
            </div>
            {/* Metric Badges */}
            <div className="grid grid-cols-3 gap-space-md pt-space-lg w-full max-w-lg">
              {[
                { stat: '10+', label: 'Provinces Activated', color: 'text-primary' },
                { stat: '120k+', label: 'Active Participants', color: 'text-tertiary' },
                { stat: '98%', label: 'Corporate Retention', color: 'text-secondary' },
              ].map(s => (
                <div key={s.label} className="p-space-sm rounded-xl bg-surface-container-low">
                  <span className={`font-headline-sm text-headline-sm font-bold block ${s.color}`}>{s.stat}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual col */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-surface-container-high flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
              <span className="material-symbols-outlined text-8xl text-primary/20">groups</span>
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent" />
              <div className="absolute bottom-space-md left-space-md right-space-md p-space-md rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md text-on-surface shadow-md">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                    <span className="material-symbols-outlined text-xl">workspace_premium</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-title-sm text-title-sm font-semibold truncate">Master Trainer Delegation</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Certified by National Fitness Associations</p>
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

      {/* Organizational Background */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start pb-space-xl">
            <div className="lg:col-span-4 flex flex-col space-y-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">Heritage &amp; Mandate</span>
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">Our Organizational Background</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Transforming personal health paradigms into sustainable corporate productivity.</p>
              <div className="pt-space-md">
                <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs text-primary">
                    <span className="material-symbols-outlined text-lg">location_on</span>
                    <span className="font-label-md text-label-md font-bold">National Operational Core</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Defined Style Sports Centre, Great East Road Corridor, Lusaka, Zambia.</p>
                  <div className="mt-space-xs flex items-center gap-space-xs text-secondary font-label-sm text-label-sm">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span>Active deployments in 10 Provincial Hubs</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 flex flex-col space-y-space-md text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:float-left first-letter:mr-2 first-letter:leading-none">
                Defined Style Health &amp; Fitness Zambia was founded on a singular conviction: vibrant health is the paramount driver of socio-economic progress. What began as an agile regional initiative has matured into the premier partner for institutional wellness, serving corporate enterprises, governmental statutory bodies, and passionate fitness communities across all ten provinces of Zambia.
              </p>
              <p>
                Recognizing the rising incidence of non-communicable lifestyle conditions and desk-bound occupational fatigue, our multi-disciplinary team instituted evidence-grounded corporate health programs. By taking structured aerobics, preventative cardiovascular routines, ergonomic workspace screenings, and group kinetic workshops right onto office campuses and public stadiums, we demystified fitness and made it an energetic, celebratory habit.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md pt-space-sm">
                {[
                  { icon: 'vital_signs', title: 'Preventative Health First', desc: 'Early detection, metabolic monitoring, and structured group workouts designed to mitigate chronic lifestyle ailments.' },
                  { icon: 'groups', title: 'Civic Inclusivity', desc: 'From corporate board members to weekend youth leagues, our aerobic movements connect people of all backgrounds.' },
                ].map(item => (
                  <div key={item.title} className="p-space-md rounded-2xl bg-surface-container-high flex gap-space-sm">
                    <span className="material-symbols-outlined text-primary text-2xl shrink-0">{item.icon}</span>
                    <div>
                      <h3 className="font-title-sm text-title-sm text-on-surface font-semibold">{item.title}</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-surface-container-highest my-space-lg" />

          {/* The Fitness Cyborg */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center pt-space-md">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-xl bg-surface-container h-[460px] flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent" />
                <span className="material-symbols-outlined text-8xl text-primary/20">person</span>
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-space-lg text-inverse-on-surface">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed-dim">The Visionary Leader</span>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-inverse-on-surface">Makungo Muyembe</h3>
                  <p className="font-body-sm text-body-sm text-inverse-on-surface/80">&quot;The Fitness Cyborg&quot; · Founder &amp; Lead Aerobics Master</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col space-y-space-md">
              <div className="flex items-center gap-space-xs text-tertiary">
                <span className="material-symbols-outlined">psychology</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">The Origin Story</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">The Vision of The Fitness Cyborg</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                In 2013, renowned Zambian fitness personality Makungo Muyembe — affectionately nicknamed <span className="text-on-surface font-semibold">&quot;The Fitness Cyborg&quot;</span> for his relentless stamina and structured coaching precision — launched <span className="text-primary font-semibold">Aerobics Mania</span>. His vision was clear: replace intimidating gym barriers with high-voltage, rhythmic aerobic festivals set to modern African beats and guided by physiological science.
              </p>
              <div className="pt-space-xs space-y-space-sm">
                {[
                  { icon: 'speed', color: 'bg-primary text-on-primary', title: 'Uncompromising Kinetic Discipline', desc: 'The "Cyborg" methodology balances progressive cardiovascular thresholds with injury prevention, ensuring accessible conditioning for all ages.' },
                  { icon: 'hub', color: 'bg-secondary-container text-on-secondary-container', title: 'Decentralized Provincial Outreach', desc: 'Expanding beyond the capital to Ndola, Kitwe, Livingstone, Solwezi, and Chipata to ensure high-standard fitness infrastructure is truly national.' },
                  { icon: 'favorite', color: 'bg-tertiary text-on-tertiary', title: 'Empowering Community Vitality', desc: 'Pioneering free open-air community bootcamps alongside formal institutional corporate retainers to guarantee equity in active living.' },
                ].map(item => (
                  <div key={item.title} className="p-space-md rounded-2xl bg-surface-container hover:bg-surface-container-high transition-colors flex items-start gap-space-md shadow-sm">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.color}`}>
                      <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-title-md text-title-md font-semibold text-on-surface">{item.title}</h4>
                      <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-[1280px] mx-auto px-margin-lg py-space-xl">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-fixed to-surface-container-high p-space-lg md:p-12 shadow-lg">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-tertiary/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center space-y-space-md">
            <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-surface-container-lowest text-primary shadow-sm">
              <span className="material-symbols-outlined text-sm">savings</span>
              <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider">A Lifetime of Energy &amp; Performance</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg lg:text-[40px] lg:leading-[48px] font-bold text-on-surface tracking-tight">
              Your Health Is Your Greatest Investment
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Whether you are an organization looking to revitalize workforce morale or an individual stepping into your peak fitness journey, our trainers are ready to guide you.
            </p>
            <div className="pt-space-md flex flex-wrap items-center justify-center gap-space-md">
              <Link href="/contact" className="inline-flex items-center justify-center h-12 px-space-xl rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all">
                <span className="material-symbols-outlined mr-space-xs">fitness_center</span>
                Join the Movement
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center h-12 px-space-xl rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-sm hover:bg-surface-variant transition-all">
                <span className="material-symbols-outlined mr-space-xs">handshake</span>
                Work With Us
              </Link>
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant pt-space-xs">
              Free consultation available for Lusaka &amp; Copperbelt corporate health audits.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
