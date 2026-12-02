'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface NotifCounts {
  total: number
  contacts: number
  registrations: number
  partnerships: number
}

export default function AdminHeader({ onMobileMenuToggle }: { onMobileMenuToggle?: () => void }) {
  const [counts, setCounts] = useState<NotifCounts | null>(null)
  const [showPanel, setShowPanel] = useState(false)

  useEffect(() => {
    const load = () =>
      fetch('/api/notifications/count').then(r => r.json()).then(setCounts).catch(() => {})
    load()
    const id = setInterval(load, 60_000)
    return () => clearInterval(id)
  }, [])

  const total = counts?.total ?? 0

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-4 lg:px-6">
      {/* Left */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <span className="lg:hidden font-semibold text-on-surface text-[15px] tracking-tight leading-tight flex-shrink-0">
          Defined Style<br /><span className="text-primary text-[11px] font-bold uppercase tracking-widest">Admin Portal</span>
        </span>
        <div className="hidden lg:flex items-center w-full max-w-md px-4 py-1.5 rounded-full bg-surface-container-highest text-on-surface-variant gap-2">
          <span className="material-symbols-outlined text-[20px] text-outline flex-shrink-0">search</span>
          <input
            className="w-full bg-transparent border-none outline-none text-body-sm font-body-sm text-on-surface placeholder:text-outline"
            placeholder="Search portal, members, events..."
            type="text"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
        <a
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-container-high transition-colors text-label-sm font-label-sm font-semibold"
          href="https://definedstylefitness.com"
          target="_blank"
          rel="noreferrer"
        >
          <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          <span>View Live Site</span>
        </a>

        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden flex-shrink-0 p-2 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[20px]">menu</span>
        </button>

        {/* Notification bell */}
        <div className="relative">
          <button
            aria-label="Notifications"
            onClick={() => setShowPanel(p => !p)}
            className="relative p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {total > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-error text-on-error text-[10px] font-bold flex items-center justify-center leading-none">
                {total > 99 ? '99+' : total}
              </span>
            )}
          </button>

          {/* Dropdown panel */}
          {showPanel && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowPanel(false)} />
              <div className="absolute right-0 top-10 z-50 w-72 rounded-2xl bg-surface-container-lowest shadow-lg border border-outline-variant/20 overflow-hidden">
                <div className="px-4 py-3 border-b border-outline-variant/20 flex items-center justify-between">
                  <span className="text-title-sm font-semibold text-on-surface">Notifications</span>
                  {total > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-label-sm font-bold">{total}</span>
                  )}
                </div>
                <div className="divide-y divide-outline-variant/10">
                  {[
                    { label: 'Contact Enquiries', count: counts?.contacts ?? 0, href: '/admin/contacts', icon: 'mail' },
                    { label: 'Event Registrations', count: counts?.registrations ?? 0, href: '/admin/registrations', icon: 'how_to_reg' },
                    { label: 'Partnership Enquiries', count: counts?.partnerships ?? 0, href: '/admin/partnerships', icon: 'contact_page' },
                  ].map(item => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setShowPanel(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-surface-container transition-colors"
                    >
                      <span className={`material-symbols-outlined text-[20px] ${item.count > 0 ? 'text-primary' : 'text-outline'}`}>{item.icon}</span>
                      <div className="flex-1">
                        <p className={`text-body-sm ${item.count > 0 ? 'font-semibold text-on-surface' : 'text-on-surface-variant'}`}>{item.label}</p>
                      </div>
                      {item.count > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-label-sm font-bold">{item.count}</span>
                      ) : (
                        <span className="text-label-sm text-outline">All read</span>
                      )}
                    </Link>
                  ))}
                </div>
                {total === 0 && (
                  <div className="px-4 py-6 text-center text-on-surface-variant text-body-sm">
                    <span className="material-symbols-outlined text-[32px] mb-2 block text-outline">notifications_none</span>
                    All caught up!
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2 pl-2">
          <div className="flex flex-col text-right">
            <span className="text-label-md font-label-md text-on-surface font-semibold leading-tight">Makungo</span>
            <span className="text-label-sm font-label-sm text-on-surface-variant leading-tight">Super Admin</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  )
}
