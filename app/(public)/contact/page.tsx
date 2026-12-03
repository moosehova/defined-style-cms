import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us — Defined Style Health & Fitness Zambia',
  description: 'Get in touch with Defined Style Health & Fitness Zambia for corporate wellness, Aerobics Mania, partnerships, media enquiries, and more.',
}

const categoryCards = [
  { icon: 'help_outline', label: 'General Enquiries', desc: 'Questions about our programmes, facilities, or how to get started.', value: 'general' },
  { icon: 'corporate_fare', label: 'Corporate Wellness', desc: 'Workplace fitness programmes, health screenings, and retainer packages.', value: 'corporate' },
  { icon: 'sports_gymnastics', label: 'Aerobics Mania', desc: 'Session schedules, registration, and community programme details.', value: 'aerobics' },
  { icon: 'sprint', label: 'Events & Marathons', desc: 'Race registrations, event sponsorship, and logistics.', value: 'events' },
  { icon: 'handshake', label: 'Partnerships & Sponsorships', desc: 'Brand partnerships, event sponsorship, and CSR alignment.', value: 'partnerships' },
]

const faqs = [
  { q: 'How do I book a corporate wellness session?', a: 'Fill out the contact form above selecting "Corporate Wellness" as the category, or use our dedicated Corporate Wellness page. Our team will respond within 24 business hours with a tailored proposal.' },
  { q: 'Are Aerobics Mania sessions really free?', a: 'Yes — all regular Aerobics Mania community sessions are completely free to attend. Just show up in comfortable workout attire. Some special events or competitions may have a small registration fee.' },
  { q: 'Where are you based and do you operate nationwide?', a: 'Our main office is in Lusaka, Zambia. We operate across all 10 provinces, delivering events, corporate wellness sessions, and community programmes nationwide.' },
  { q: 'How can my organization become a partner or sponsor?', a: 'We offer Platinum, Gold, and Community partnership tiers with different benefit levels. Contact us via the form or visit our Partners & Sponsors page to learn about partnership packages.' },
  { q: 'Can I book Defined Style for a private corporate event?', a: 'Absolutely. We regularly deliver custom fitness activations, team-building events, and health days for corporate clients. Send us your brief via the form and we will design a tailored programme.' },
  { q: 'How do I get press materials or arrange an interview?', a: 'For media enquiries, interviews, or access to our press kit, select "Media & Press" in the form category. Our communications team handles all media requests promptly.' },
]

export default function ContactPage() {
  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-space-xl border-b border-outline-variant/20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg text-center relative z-10">
          <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-highest text-primary font-label-md text-label-md uppercase tracking-wider mb-space-sm">
            <span className="material-symbols-outlined text-sm">mail</span>
            <span>Get In Touch</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg lg:text-[42px] lg:leading-[50px] font-bold text-on-surface tracking-tight max-w-3xl mx-auto">
            Let&apos;s Connect. Let&apos;s Get Moving.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl mx-auto">
            Reach our team for corporate wellness enquiries, event partnerships, media requests, or simply to learn more about Defined Style Health &amp; Fitness Zambia.
          </p>
        </div>
      </section>

      {/* Category cards */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="mb-space-lg text-center">
          <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">What can we help you with?</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Select a category below or scroll down to fill in the form.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
          {categoryCards.map(card => (
            <a
              key={card.value}
              href="#contact-form"
              className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20 flex flex-col gap-space-sm hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-xl">{card.icon}</span>
              </div>
              <h3 className="font-title-sm text-title-sm font-semibold text-on-surface leading-snug">{card.label}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{card.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Form + contact info */}
      <section id="contact-form" className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg pb-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-space-lg md:p-space-xl shadow-md border border-outline-variant/20">
            <div className="flex items-center gap-space-sm pb-space-md border-b border-outline-variant/20 mb-space-lg">
              <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">mail</span>
              </div>
              <div>
                <h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Send Us a Message</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">We&apos;ll get back to you within 24–48 business hours.</p>
              </div>
            </div>
            <ContactForm />
          </div>

          {/* Right sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            {/* Direct contact */}
            <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20">
              <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-space-md">Direct Contact</h3>
              <div className="flex flex-col gap-space-md">
                {[
                  { icon: 'mail', label: 'Email', value: 'info@definedstyle.co.zm' },
                  { icon: 'phone', label: 'Phone', value: '+260 XXX XXX XXX' },
                  { icon: 'chat', label: 'WhatsApp', value: '+260 XXX XXX XXX' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-space-sm">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <span className="material-symbols-outlined text-lg">{item.icon}</span>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{item.label}</p>
                      <p className="font-body-md text-body-md text-on-surface">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20">
              <div className="flex items-center gap-space-sm mb-space-md">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">location_on</span>
                </div>
                <h3 className="font-title-md text-title-md font-bold text-on-surface">Location</h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface font-semibold">Lusaka, Zambia</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Headquartered in Lusaka. Active in all 10 provinces nationwide.
              </p>
            </div>

            {/* Response time */}
            <div className="bg-primary rounded-2xl p-space-lg shadow-sm text-on-primary">
              <span className="material-symbols-outlined text-2xl mb-space-xs block">schedule</span>
              <h3 className="font-title-md text-title-md font-bold mb-1">Response Times</h3>
              <ul className="space-y-1 font-body-sm text-body-sm text-on-primary/90">
                <li>General enquiries: 24–48 hours</li>
                <li>Corporate wellness: Same business day</li>
                <li>Media requests: Within 24 hours</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg">
          <div className="mb-space-lg text-center">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Common Questions</span>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">Frequently Asked Questions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md max-w-4xl mx-auto">
            {faqs.map(faq => (
              <div key={faq.q} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20">
                <h3 className="font-title-sm text-title-sm font-semibold text-on-surface mb-space-sm">{faq.q}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{faq.a}</p>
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
            <h2 className="font-headline-md text-headline-md font-bold text-white">Be Part of a Healthier, More Active Zambia.</h2>
            <p className="font-body-md text-body-md text-white/90 mt-space-xs">
              Join 45,000+ Zambians already moving with Defined Style Health &amp; Fitness.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-space-sm shrink-0">
            <Link href="/programmes" className="px-7 h-12 rounded-full bg-white text-primary font-label-lg text-label-lg font-bold hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center">
              Explore Programmes
            </Link>
            <Link href="/about" className="px-7 h-12 rounded-full border border-white/40 text-white font-label-lg text-label-lg hover:bg-white/10 transition-colors flex items-center justify-center">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
