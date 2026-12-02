'use client'
import { useState, useEffect } from 'react'

interface AdminUser {
  id: number
  username: string
  created_at: string
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin-users').then(r => r.json()).then(d => {
      setUsers(Array.isArray(d) ? d : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-display-sm font-display-sm text-on-surface mb-1">Users & Permissions</h1>
        <p className="text-body-md text-on-surface-variant">Admin accounts with access to this portal. Contact your developer to add or remove users.</p>
      </div>

      <div className="bg-surface-container rounded-2xl p-4 mb-6 flex items-start gap-3">
        <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
        <div>
          <p className="text-body-sm text-on-surface font-medium">Role-based permissions coming soon</p>
          <p className="text-body-sm text-on-surface-variant mt-0.5">Currently all admin accounts have full access. Role management will be added in a future update. To change your password, contact your developer or use the database directly.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">manage_accounts</span>
          <p className="text-body-lg">No users found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {users.map(user => (
            <div key={user.id} className="bg-surface-container-lowest rounded-2xl px-5 py-4 border border-outline-variant/20 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                <span className="text-on-primary font-bold text-title-md">{user.username[0].toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-title-sm font-semibold text-on-surface">{user.username}</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-label-sm font-semibold">Super Admin</span>
                </div>
                <p className="text-label-sm text-on-surface-variant mt-0.5">Member since {fmtDate(user.created_at)}</p>
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success"></span>
                <span className="text-label-sm text-on-surface-variant">Active</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
