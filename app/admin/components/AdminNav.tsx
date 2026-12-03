'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const sections = [
  {
    label: 'Page Editors',
    links: [
      { href: '/admin', label: 'Dashboard', icon: 'dashboard', exact: true },
      { href: '/admin/pages', label: 'Website Pages', icon: 'web' },
      { href: '/admin/homepage', label: 'Homepage Manager', icon: 'view_quilt' },
      { href: '/admin/about', label: 'About Us Page', icon: 'info' },
      { href: '/admin/aerobics-page', label: 'Aerobics Page', icon: 'fitness_center' },
    ],
  },
  {
    label: 'Content Management',
    links: [
      { href: '/admin/news', label: 'News & Media', icon: 'newspaper' },
      { href: '/admin/aerobics', label: 'Aerobics Mania', icon: 'sports_gymnastics' },
      { href: '/admin/events', label: 'Events & Marathons', icon: 'directions_run' },
      { href: '/admin/wellness', label: 'Corporate Wellness', icon: 'corporate_fare' },
      { href: '/admin/programmes', label: 'Programmes', icon: 'sports' },
      { href: '/admin/team', label: 'Team & Staff', icon: 'group' },
      { href: '/admin/partners', label: 'Partners & Sponsors', icon: 'handshake' },
      { href: '/admin/media', label: 'Media Library', icon: 'photo_library' },
    ],
  },
  {
    label: 'Interactions & Logs',
    links: [
      { href: '/admin/contacts', label: 'Contact Enquiries', icon: 'mail' },
      { href: '/admin/registrations', label: 'Event Registrations', icon: 'how_to_reg' },
      { href: '/admin/partnerships', label: 'Partnership Enquiries', icon: 'contact_page' },
    ],
  },
  {
    label: 'Administration',
    links: [
      { href: '/admin/contact-settings', label: 'Contact Page Settings', icon: 'contact_phone' },
      { href: '/admin/settings', label: 'Website Settings', icon: 'settings' },
      { href: '/admin/users', label: 'Users & Permissions', icon: 'manage_accounts' },
      { href: '/admin/activity', label: 'Activity Log', icon: 'history' },
    ],
  },
]

export default function AdminNav({ mobileOpen, onMobileClose }: {
  mobileOpen?: boolean
  onMobileClose?: () => void
}) {
  const path = usePathname()
  const router = useRouter()

  function isActive(href: string, exact?: boolean) {
    if (exact) return path === href
    return path.startsWith(href)
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <aside className={`fixed left-0 top-0 h-screen w-72 bg-surface-container-low shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex flex-col justify-between overflow-y-auto transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex flex-col">
        {/* Mobile close button */}
        <div className="flex justify-end px-4 pt-3 lg:hidden">
          <button
            onClick={onMobileClose}
            className="p-1.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        {/* Logo */}
        <div className="h-16 px-space-md flex items-center gap-space-sm bg-surface-container-low border-b border-outline-variant/30">
          <img alt="DSF Logo" className="h-8 w-auto object-contain" src="/logo.png" />
          <div className="flex flex-col">
            <span className="text-title-sm font-title-sm text-on-surface font-semibold tracking-tight leading-tight">Defined Style</span>
            <span className="text-label-sm font-label-sm text-on-surface-variant leading-tight">Zambia CMS Portal</span>
          </div>
        </div>

        {/* Nav sections */}
        {sections.map(section => (
          <div key={section.label}>
            <div className="px-space-md pt-space-sm pb-space-xs">
              <p className="px-space-sm py-space-xs text-label-sm font-label-sm uppercase tracking-wider text-outline font-semibold">
                {section.label}
              </p>
            </div>
            <nav className="flex flex-col gap-space-xs px-space-sm">
              {section.links.map(link => {
                const active = isActive(link.href, link.exact)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onMobileClose}
                    className={`flex items-center gap-space-sm px-space-md py-space-sm rounded-lg transition-colors text-label-lg font-label-lg ${
                      active
                        ? 'bg-primary-container text-on-primary font-bold'
                        : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
                    <span>{link.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Bottom: status + logout */}
      <div className="p-space-md m-space-sm rounded-xl bg-surface-container flex flex-col gap-space-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-space-xs">
            <span className="w-2 h-2 rounded-full bg-success"></span>
            <span className="text-label-sm font-label-sm text-on-surface font-medium">Neon Connected</span>
          </div>
          <span className="text-label-sm font-label-sm text-outline">v1.0.0</span>
        </div>
        <button
          onClick={logout}
          className="flex items-center justify-center gap-space-xs w-full py-space-xs px-space-sm rounded-lg text-error hover:bg-error-container hover:text-on-error-container text-label-md font-label-md transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  )
}
