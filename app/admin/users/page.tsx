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
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ username: '', password: '', confirm: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = () =>
    fetch('/api/admin-users').then(r => r.json()).then(d => {
      setUsers(Array.isArray(d) ? d : [])
      setLoading(false)
    }).catch(() => setLoading(false))

  useEffect(() => { load() }, [])

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    if (form.password.length < 8) { setError('Password must be at least 8 characters'); return }
    setSaving(true)
    try {
      const res = await fetch('/api/admin-users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: form.username, password: form.password }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Failed to create user'); return }
      setSuccess(`User "${form.username}" created successfully`)
      setForm({ username: '', password: '', confirm: '' })
      setShowAdd(false)
      load()
      setTimeout(() => setSuccess(''), 4000)
    } catch {
      setError('Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-display-sm font-display-sm text-on-surface mb-1">Users & Permissions</h1>
          <p className="text-body-md text-on-surface-variant">Admin accounts with access to this portal.</p>
        </div>
        <button
          onClick={() => { setShowAdd(true); setError('') }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary text-label-md font-semibold hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          Add User
        </button>
      </div>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-success/10 text-success flex items-center gap-2 text-body-sm">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          {success}
        </div>
      )}

      <div className="bg-surface-container rounded-2xl p-4 mb-6 flex items-start gap-3">
        <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
        <div>
          <p className="text-body-sm text-on-surface font-medium">Role-based permissions coming soon</p>
          <p className="text-body-sm text-on-surface-variant mt-0.5">Currently all admin accounts have full access. Role management will be added in a future update.</p>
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

      {/* Add User Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-surface rounded-3xl shadow-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-outline-variant/20 flex items-center justify-between">
              <h2 className="text-title-lg font-semibold text-on-surface">Add New User</h2>
              <button onClick={() => setShowAdd(false)} className="p-1.5 rounded-full hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">close</span>
              </button>
            </div>
            <form onSubmit={handleAdd} className="px-6 py-5 space-y-4">
              {error && (
                <div className="px-4 py-3 rounded-xl bg-error/10 text-error text-body-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  {error}
                </div>
              )}
              <div>
                <label className="block text-label-md font-medium text-on-surface mb-1.5">Username</label>
                <input
                  type="text"
                  required
                  value={form.username}
                  onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface text-body-md outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  placeholder="e.g. jane.doe"
                />
              </div>
              <div>
                <label className="block text-label-md font-medium text-on-surface mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface text-body-md outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  placeholder="At least 8 characters"
                />
              </div>
              <div>
                <label className="block text-label-md font-medium text-on-surface mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={form.confirm}
                  onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface text-body-md outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  placeholder="Repeat password"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdd(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-outline-variant/40 text-on-surface-variant text-label-md font-medium hover:bg-surface-container transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-label-md font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
                  {saving ? <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> : <span className="material-symbols-outlined text-[18px]">person_add</span>}
                  {saving ? 'Creating…' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
