import Link from 'next/link'
import Image from 'next/image'

export default function PublicFooter() {
  return (
    <footer className="w-full bg-surface-container-low shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-[1280px] mx-auto px-margin-lg py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-space-xl">
          {/* Brand */}
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <Image src="/logo.png" alt="Defined Style Health & Fitness Zambia" width={120} height={36} className="h-8 w-auto object-contain" />
              <div className="h-6 w-px bg-outline-variant opacity-50" />
              <span className="font-label-lg text-label-lg font-bold text-primary">Aerobics Mania</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Premier corporate health, wellness, and structured fitness institution advancing community vitality across Zambia.
            </p>
          </div>

          {/* Programs */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-title-sm text-title-sm text-on-surface">Programs</span>
            <ul className="flex flex-col gap-space-xs">
              {[
                { href: '/programmes', label: 'Executive Fitness' },
                { href: '/corporate-wellness', label: 'Corporate Wellness' },
                { href: '/aerobics-mania', label: 'Aerobics Mania Series' },
                { href: '/programmes', label: 'Nutrition & Lifestyle' },
              ].map(l => (
                <li key={l.label} className="font-body-md text-body-md text-on-surface-variant">
                  <Link href={l.href} className="hover:text-on-surface transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-title-sm text-title-sm text-on-surface">Reach</span>
            <ul className="flex flex-col gap-space-xs">
              {[
                { href: '/contact', label: 'Lusaka Headquarters' },
                { href: '/events', label: 'Nationwide Events' },
                { href: '/partners', label: 'Partner Facilities' },
                { href: '/media', label: 'Media & Press' },
              ].map(l => (
                <li key={l.label} className="font-body-md text-body-md text-on-surface-variant">
                  <Link href={l.href} className="hover:text-on-surface transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-title-sm text-title-sm text-on-surface">Legal</span>
            <ul className="flex flex-col gap-space-xs">
              {[
                { href: '#', label: 'Privacy Policy' },
                { href: '#', label: 'Terms of Service' },
                { href: '#', label: 'Health & Safety Waiver' },
                { href: '#', label: 'Compliance & Governance' },
              ].map(l => (
                <li key={l.label} className="font-body-md text-body-md text-on-surface-variant">
                  <Link href={l.href} className="hover:text-on-surface transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-space-xl pt-space-md flex flex-col md:flex-row items-center justify-between gap-space-sm text-center md:text-left">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2013-2026 Defined Style Health &amp; Fitness Zambia. All rights reserved.
          </p>
          <p className="font-label-sm text-label-sm text-outline">
            Empowering Zambia&apos;s Corporate &amp; Individual Vitality
          </p>
        </div>
      </div>
    </footer>
  )
}
