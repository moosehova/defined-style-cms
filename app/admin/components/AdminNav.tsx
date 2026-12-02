'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const links = [
  { href: '/admin', label: '📊 Dashboard' },
  { href: '/admin/events', label: '📅 Events' },
  { href: '/admin/news', label: '📰 News & Media' },
  { href: '/admin/contacts', label: '📬 Contact Forms' },
]

export default function AdminNav() {
  const path = usePathname()
  const router = useRouter()
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }
  return (
    <aside className="w-56 bg-blue-900 text-white flex flex-col min-h-screen shrink-0">
      <div className="p-5 border-b border-blue-700">
        <div className="font-black text-xl">DSF·CMS</div>
        <div className="text-blue-300 text-xs mt-1">Defined Style Fitness</div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map(l => (
          <Link key={l.href} href={l.href}
            className={`block px-3 py-2 rounded-lg text-sm transition ${path === l.href ? 'bg-blue-700 text-white' : 'text-blue-200 hover:bg-blue-800'}`}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="p-3">
        <button onClick={logout} className="w-full text-left px-3 py-2 rounded-lg text-sm text-blue-300 hover:bg-blue-800 transition">
          🚪 Sign Out
        </button>
      </div>
    </aside>
  )
}
