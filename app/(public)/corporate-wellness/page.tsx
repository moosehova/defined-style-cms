import Link from 'next/link'

export const metadata = { title: 'Corporate Wellness — Defined Style Fitness' }

const packages = [
  { name: 'Starter', desc: 'Perfect for small teams', features: ['Monthly fitness session', 'Wellness assessment', 'Health tips newsletter', 'Up to 20 employees'] },
  { name: 'Growth', desc: 'For growing organisations', features: ['Weekly fitness sessions', 'Nutrition workshops', 'Stress management seminars', 'Health screenings', 'Up to 100 employees'], highlight: true },
  { name: 'Enterprise', desc: 'Full corporate wellness', features: ['Dedicated wellness coordinator', 'Daily fitness programming', 'Ergonomics assessment', 'Mental health support', 'Unlimited employees'] },
]

const benefits = [
  { icon: 'trending_up', label: 'Increased Productivity', desc: 'Healthier employees perform better and stay focused longer' },
  { icon: 'health_and_safety', label: 'Reduced Sick Days', desc: 'Regular exercise strengthens immunity and reduces absenteeism' },
  { icon: 'sentiment_very_satisfied', label: 'Better Morale', desc: 'Team fitness activities build camaraderie and boost satisfaction' },
  { icon: 'savings', label: 'Lower Healthcare Costs', desc: 'Prevention is cheaper than cure — invest in wellness upfront' },
  { icon: 'star', label: 'Talent Attraction', desc: 'Top professionals choose employers who invest in their wellbeing' },
  { icon: 'diversity_3', label: 'Team Bonding', desc: 'Shared fitness goals unite diverse teams around a common purpose' },
]

export default function CorporateWellnessPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-on-primary/10 rounded-full text-sm font-medium mb-6">
              For Organisations
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Corporate Wellness Solutions</h1>
            <p className="text-xl text-on-primary/80 mb-8">
              Invest in your most valuable asset — your people. Defined Style brings professional fitness and wellness programming directly to your workplace.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-colors">
              Request a Proposal
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-on-surface">Why Corporate Wellness Matters</h2>
            <p className="text-on-surface-variant mt-2 text-lg">The business case for investing in your team&apos;s health</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(b => (
              <div key={b.label} className="bg-surface-container-low rounded-xl p-6 border border-outline-variant">
                <span className="material-symbols-outlined text-3xl text-primary mb-4">{b.icon}</span>
                <h3 className="text-lg font-semibold text-on-surface mb-2">{b.label}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-on-surface">What We Offer</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: 'fitness_center', title: 'On-Site Fitness Sessions', desc: 'Professional instructors come to your workplace to run group fitness classes — before work, during lunch, or after hours. We adapt to your schedule.' },
              { icon: 'restaurant', title: 'Nutrition Workshops', desc: 'Interactive seminars on healthy eating, meal planning, and nutrition science — practical advice your team can apply immediately.' },
              { icon: 'psychology', title: 'Mental Wellness Programmes', desc: 'Stress management, mindfulness, and resilience training to help your team thrive under pressure and maintain work-life balance.' },
              { icon: 'monitor_heart', title: 'Health Screenings', desc: 'Blood pressure, BMI, glucose, and fitness assessments to give your team a clear picture of their health and areas to improve.' },
              { icon: 'sports_score', title: 'Corporate Fitness Challenges', desc: 'Team-based step challenges, weight-loss competitions, and wellness milestones to build culture and keep motivation high.' },
              { icon: 'school', title: 'Health Education', desc: 'Monthly newsletters, lunch-and-learn sessions, and digital resources keeping your team informed and inspired year-round.' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 p-6 bg-white rounded-xl border border-outline-variant">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-2xl">{item.icon}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-on-surface mb-1">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-on-surface">Wellness Packages</h2>
            <p className="text-on-surface-variant mt-2">Flexible plans built around your organisation&apos;s size and goals</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map(pkg => (
              <div key={pkg.name} className={`rounded-xl overflow-hidden border ${pkg.highlight ? 'border-primary shadow-lg shadow-primary/10' : 'border-outline-variant'}`}>
                {pkg.highlight && (
                  <div className="bg-primary text-on-primary text-center py-2 text-sm font-medium">Most Popular</div>
                )}
                <div className={`p-6 ${pkg.highlight ? 'bg-primary/5' : 'bg-white'}`}>
                  <h3 className="text-xl font-bold text-on-surface">{pkg.name}</h3>
                  <p className="text-on-surface-variant text-sm mb-5">{pkg.desc}</p>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-on-surface-variant">
                        <span className="material-symbols-outlined text-primary text-base mt-0.5">check</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`block text-center py-2.5 rounded-full font-medium text-sm transition-colors ${
                    pkg.highlight ? 'bg-primary text-on-primary hover:bg-primary/90' : 'border border-primary text-primary hover:bg-primary/5'
                  }`}>
                    Get a Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-on-surface-variant mt-6">All packages are customisable. Contact us for tailored pricing.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-on-primary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to Transform Your Workplace?</h2>
          <p className="text-on-primary/80 mb-8">
            Let&apos;s design a wellness programme that fits your team, budget, and culture. Our experts will create a customised proposal within 48 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="px-8 py-3 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-colors">
              Request a Proposal
            </Link>
            <a href="tel:+260971000000" className="px-8 py-3 border-2 border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition-colors">
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
