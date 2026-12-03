import Link from 'next/link'

export default function PublicFooter() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand / Mission */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-inverse-primary rounded-full flex items-center justify-center">
                <span className="text-on-primary-fixed font-bold text-sm">DS</span>
              </div>
              <span className="font-bold text-inverse-on-surface text-base">Defined Style</span>
            </div>
            <p className="text-sm text-inverse-on-surface/70 leading-relaxed">
              Zambia&apos;s premier health and fitness community — empowering people to live stronger, healthier lives through expert-led programmes and community events.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-sm font-semibold text-inverse-on-surface mb-4 uppercase tracking-wider">Programmes</h3>
            <ul className="space-y-2">
              {[
                { href: '/programmes', label: 'All Programmes' },
                { href: '/aerobics-mania', label: 'Aerobics Mania Series' },
                { href: '/corporate-wellness', label: 'Corporate Wellness' },
                { href: '/events', label: 'Events & Marathons' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach */}
          <div>
            <h3 className="text-sm font-semibold text-inverse-on-surface mb-4 uppercase tracking-wider">Reach Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-base text-inverse-on-surface/60 mt-0.5">location_on</span>
                <span className="text-sm text-inverse-on-surface/70">Lusaka, Zambia</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-inverse-on-surface/60">mail</span>
                <a href="mailto:info@definedstylefitness.com" className="text-sm text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors">
                  info@definedstylefitness.com
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-sm text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors">
                  Partners &amp; Sponsors
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-inverse-on-surface mb-4 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/media', label: 'Media &amp; Press' },
                { href: '/contact', label: 'Privacy Policy' },
                { href: '/contact', label: 'Terms of Use' },
              ].map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="text-sm text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors" dangerouslySetInnerHTML={{ __html: l.label }} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-inverse-on-surface/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-inverse-on-surface/50">
            © {new Date().getFullYear()} Defined Style Health &amp; Fitness Zambia. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="text-xs text-inverse-on-surface/50 hover:text-inverse-on-surface/80 transition-colors">About</Link>
            <Link href="/contact" className="text-xs text-inverse-on-surface/50 hover:text-inverse-on-surface/80 transition-colors">Contact</Link>
            <Link href="/admin" className="text-xs text-inverse-on-surface/30 hover:text-inverse-on-surface/50 transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
