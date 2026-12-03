'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

const mainNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/programmes', label: 'Our Programmes' },
  { href: '/corporate-wellness', label: 'Corporate Wellness' },
]

const moreLinks = [
  { href: '/events', label: 'Events & Marathons' },
  { href: '/aerobics-mania', label: 'Aerobics Mania Series' },
  { href: '/partners', label: 'Partners & Sponsors' },
  { href: '/media', label: 'Media & Press' },
]

const allMobileLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/programmes', label: 'Our Programmes' },
  { href: '/corporate-wellness', label: 'Corporate Wellness' },
  { href: '/events', label: 'Events & Marathons' },
  { href: '/aerobics-mania', label: 'Aerobics Mania' },
  { href: '/partners', label: 'Partners & Sponsors' },
  { href: '/media', label: 'Media & Press' },
  { href: '/contact', label: 'Contact Us' },
]

export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface-container/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/30">
        <div className="h-20 max-w-[1280px] mx-auto px-margin lg:px-margin-lg flex items-center justify-between gap-space-sm">
          {/* Mobile hamburger */}
          <button
            id="ds-mb-btn"
            className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div className="flex items-center gap-space-sm shrink-0">
            <Link href="/" className="flex items-center gap-space-xs">
              <Image src="/images/defined_style_fitness.png" alt="Defined Style Fitness" width={160} height={48} className="h-10 w-auto object-contain" />
              <div className="w-px h-6 bg-outline-variant mx-2" />
              <Image src="/images/aerobics_mania.png" alt="Aerobics Mania" width={130} height={40} className="h-8 w-auto object-contain" />
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center flex-1 justify-center px-space-xs gap-space-lg">
            {mainNavLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-lg text-label-lg whitespace-nowrap px-space-xs py-1 transition-colors ${
                  pathname === link.href
                    ? 'text-primary font-title-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/* More dropdown */}
            <div className="relative group inline-block">
              <button className="inline-flex items-center gap-1 font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap px-space-xs py-1 focus:outline-none" type="button">
                <span>More</span>
                <svg className="w-4 h-4 transition-transform group-hover:rotate-180 duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                </svg>
              </button>
              <div className="hidden group-hover:block absolute top-full left-0 mt-2 w-56 rounded-xl bg-white shadow-xl border border-slate-100 py-2 z-50">
                {moreLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center px-4 py-2 text-label-md text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="my-1 border-t border-slate-100" />
                <Link href="/contact" className="flex items-center px-4 py-2 text-label-md text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-space-xs shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-10 px-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap shadow-sm"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed left-0 right-0 bottom-0 z-40 bg-white overflow-y-auto border-t border-slate-100 shadow-lg"
          style={{ top: '80px' }}
        >
          <div className="flex flex-col p-5 gap-1">
            {allMobileLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center h-11 px-6 rounded-full font-label-lg text-label-lg shadow-sm w-full bg-primary text-on-primary"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
