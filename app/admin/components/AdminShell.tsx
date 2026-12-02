'use client'
import { useState } from 'react'
import AdminNav from './AdminNav'
import AdminHeader from './AdminHeader'

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface overflow-x-hidden">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <AdminNav mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="lg:pl-72 overflow-x-hidden">
        <AdminHeader onMobileMenuToggle={() => setMobileOpen(o => !o)} />
        <main className="relative pt-16 bg-surface min-h-screen w-full max-w-full overflow-x-hidden px-4 lg:px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  )
}
