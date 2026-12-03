import ContactForm from './ContactForm'

export const metadata = { title: 'Contact Us — Defined Style Fitness' }

const contactInfo = [
  { icon: 'location_on', label: 'Location', value: 'Lusaka, Zambia' },
  { icon: 'mail', label: 'Email', value: 'info@definedstylefitness.com', href: 'mailto:info@definedstylefitness.com' },
  { icon: 'schedule', label: 'Office Hours', value: 'Mon–Fri: 8am – 5pm CAT' },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-xl text-on-primary/80">
              Whether you&apos;re interested in our programmes, want to partner with us, or just have a question — we&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Info sidebar */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-on-surface mb-4">Contact Information</h2>
                <div className="space-y-4">
                  {contactInfo.map(item => (
                    <div key={item.label} className="flex gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-on-surface-variant uppercase tracking-wide">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-sm text-on-surface hover:text-primary transition-colors">{item.value}</a>
                        ) : (
                          <div className="text-sm text-on-surface">{item.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant">
                <h3 className="font-semibold text-on-surface mb-3">Quick Links</h3>
                <ul className="space-y-2">
                  {[
                    { href: '/programmes', label: 'Browse Programmes' },
                    { href: '/events', label: 'Upcoming Events' },
                    { href: '/corporate-wellness', label: 'Corporate Wellness' },
                    { href: '/partners', label: 'Partnership Opportunities' },
                  ].map(l => (
                    <li key={l.href}>
                      <a href={l.href} className="flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all">
                        <span className="material-symbols-outlined text-base">arrow_forward</span>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Response time */}
              <div className="bg-primary/5 rounded-xl p-5 border border-primary/10">
                <span className="material-symbols-outlined text-primary text-2xl mb-2">timer</span>
                <h3 className="font-semibold text-on-surface mb-1">Quick Response</h3>
                <p className="text-sm text-on-surface-variant">We aim to respond to all enquiries within 24 business hours.</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-outline-variant p-6 sm:p-8">
                <h2 className="text-xl font-bold text-on-surface mb-6">Send a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional enquiry types */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-on-surface mb-6 text-center">Other Ways to Connect</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: 'sports_score', title: 'Event Registration', desc: 'Looking to register for an upcoming event? Browse our events calendar.', href: '/events', cta: 'View Events' },
              { icon: 'business_center', title: 'Corporate Wellness', desc: 'Bring wellness to your workplace. Request a customised proposal.', href: '/corporate-wellness', cta: 'Learn More' },
              { icon: 'handshake', title: 'Partnerships', desc: 'Interested in sponsoring an event or becoming a partner?', href: '/partners', cta: 'Partner with Us' },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-xl border border-outline-variant p-6 text-center">
                <span className="material-symbols-outlined text-3xl text-primary mb-3">{item.icon}</span>
                <h3 className="font-semibold text-on-surface mb-2">{item.title}</h3>
                <p className="text-sm text-on-surface-variant mb-4">{item.desc}</p>
                <a href={item.href} className="text-sm text-primary font-medium hover:underline flex items-center justify-center gap-1">
                  {item.cta} <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
