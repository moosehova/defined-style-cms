'use client'
import { useState, useEffect } from 'react'

interface AdminUser {
  id: number
  username: string
  created_at: string
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

const ROLE_TIERS = [
  {
    tier: 'Tier 1 • Root', role: 'Super Administrator', color: 'bg-primary',
    icon: 'shield_person', iconColor: 'text-primary', badgeColor: 'bg-primary/10 text-primary',
    desc: 'Full access to all system modules, SEO meta, user role delegation, content publishing, and database policy parameters.',
    perms: ['User role allocation & revoking', 'Website settings & DNS/SEO controls', 'Audit log clearing & export'],
    denied: [],
  },
  {
    tier: 'Tier 2 • Publishing', role: 'Content Editor', color: 'bg-secondary',
    icon: 'edit_note', iconColor: 'text-secondary', badgeColor: 'bg-secondary-container text-on-secondary-fixed',
    desc: 'Manage website pages, news articles, multimedia assets, Aerobics Mania schedules, and marathon descriptions.',
    perms: ['Create & publish articles, pages', 'Media library uploads & tagging'],
    denied: ['Cannot modify system security/users'],
  },
  {
    tier: 'Tier 3 • Operations', role: 'Enquiries Manager', color: 'bg-warning',
    icon: 'inbox', iconColor: 'text-warning', badgeColor: 'bg-surface-container-high text-warning',
    desc: 'Review and triage public inquiries, event registration submissions, and corporate fitness wellness proposals.',
    perms: ['Access contact enquiry pipelines', 'Export event registration lists'],
    denied: ['Read-only on website layouts'],
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ username: '', password: '', confirm: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [search, setSearch] = useState('')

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
      setSuccess(`Administrator "${form.username}" created successfully`)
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

  const filtered = users.filter(u => !search || u.username.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="px-6 lg:px-8 py-6 flex flex-col gap-6 max-w-[1440px]">
      {/* Breadcrumb + Header */}
      <div className="flex flex-col gap-1">
        <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Administration</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-primary font-semibold">Users & Permissions</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
          <div className="flex flex-col max-w-2xl">
            <div className="flex items-center gap-1 text-label-sm uppercase tracking-wider text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
              <span>Access Governance & Security</span>
            </div>
            <h1 className="text-headline-md font-semibold text-on-surface tracking-tight mt-1">Users & Role-Based Permissions</h1>
            <p className="text-body-md text-on-surface-variant mt-1 leading-relaxed">
              Manage administrator accounts, assign access tiers, and control platform governance. Roles are strictly designated by authorized super administrators.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap self-start lg:self-center">
            <button
              onClick={() => { setShowAdd(true); setError('') }}
              className="flex items-center gap-1 px-5 h-10 rounded-full bg-primary-container text-on-primary hover:bg-primary transition-all text-label-lg shadow-md hover:shadow-lg active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              <span>+ Invite New Administrator</span>
            </button>
          </div>
        </div>
      </div>

      {success && (
        <div className="px-4 py-3 rounded-xl bg-success/10 text-success flex items-center gap-2 text-body-sm">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          {success}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Administrators', value: loading ? '…' : String(users.length), sub: 'Super Admin Baseline', icon: 'manage_accounts', color: 'text-primary bg-primary/10', bar: 'bg-primary', pct: 100 },
          { label: 'Active Accounts', value: loading ? '…' : String(users.length), sub: '100% Operational', icon: 'how_to_reg', color: 'text-success bg-surface-container', bar: 'bg-success', pct: 100 },
          { label: 'Pending Invitations', value: '0', sub: 'No Open Invites', icon: 'mark_email_unread', color: 'text-outline bg-surface-container', bar: 'bg-outline', pct: 0 },
          { label: 'Access Governance', value: null, sub: 'Row-Level Security Active', icon: 'security', color: 'text-primary bg-secondary-container', bar: null, pct: 0, special: 'Strict RBAC & RLS' },
        ].map((card, i) => (
          <div key={i} className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-label-md text-on-surface-variant font-medium">{card.label}</span>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center ${card.color}`}>
                <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              {card.special ? (
                <div className="flex flex-col">
                  <span className="text-title-md font-semibold text-primary">{card.special}</span>
                  <span className="text-label-sm text-outline mt-0.5">{card.sub}</span>
                </div>
              ) : (
                <>
                  <span className="text-headline-md font-bold text-on-surface">{card.value}</span>
                  <span className="text-label-sm text-success bg-surface-container px-2 py-0.5 rounded-full font-medium">{card.sub}</span>
                </>
              )}
            </div>
            {card.bar && (
              <div className="mt-2 w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                <div className={`${card.bar} h-full rounded-full`} style={{ width: `${card.pct}%` }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Directory */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 flex flex-col gap-4">
        {/* Filter tabs + search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            <button className="px-3.5 py-1.5 rounded-full bg-primary text-on-primary text-label-md shadow-sm flex items-center gap-1.5">
              <span>All Users</span>
              <span className="px-1.5 rounded-full bg-on-primary/20 text-label-sm font-semibold">{users.length}</span>
            </button>
            <button className="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-md flex items-center gap-1.5">
              <span>Super Admin</span>
              <span className="px-1.5 rounded-full bg-outline-variant/40 text-label-sm">{users.length}</span>
            </button>
            <button className="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-md flex items-center gap-1.5">
              <span>Content Editors</span>
              <span className="px-1.5 rounded-full bg-outline-variant/40 text-label-sm">0</span>
            </button>
            <button className="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-md flex items-center gap-1.5">
              <span>Enquiries Managers</span>
              <span className="px-1.5 rounded-full bg-outline-variant/40 text-label-sm">0</span>
            </button>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant text-label-sm whitespace-nowrap">
            <span className="inline-block w-2 h-2 rounded-full bg-success" />
            <span>Lusaka Node Synchronized</span>
          </div>
        </div>

        {/* Search + filters toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
          <div className="md:col-span-6 relative flex items-center">
            <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px]">search</span>
            <input
              className="w-full bg-surface-container-low pl-10 pr-4 py-2.5 rounded-xl text-body-md text-on-surface placeholder-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary shadow-inner"
              placeholder="Search administrators by name or username..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="md:col-span-3 relative">
            <select className="w-full appearance-none bg-surface-container-low px-4 py-2.5 rounded-xl text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer pr-9">
              <option>Role: All Roles</option>
              <option>Super Administrator</option>
              <option>Content Editor</option>
              <option>Enquiries Manager</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">expand_more</span>
          </div>
          <div className="md:col-span-3 relative">
            <select className="w-full appearance-none bg-surface-container-low px-4 py-2.5 rounded-xl text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer pr-9">
              <option>Status: All Statuses</option>
              <option>Active Operational</option>
              <option>Invitation Pending</option>
              <option>Suspended / Inactive</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">tune</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl bg-surface-container-low/50">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high text-on-surface-variant text-label-md uppercase tracking-wider">
                <th className="py-3 px-4 rounded-l-lg font-semibold">Administrator</th>
                <th className="py-3 px-4 font-semibold hidden md:table-cell">Username</th>
                <th className="py-3 px-4 font-semibold">Assigned Role</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold hidden lg:table-cell">Member Since</th>
                <th className="py-3 px-4 text-right rounded-r-lg font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-on-surface-variant text-body-sm">
                  <span className="material-symbols-outlined animate-spin text-[20px] mr-2">progress_activity</span>Loading…
                </td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-12 text-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-[36px] block mb-2">search_off</span>
                  <p className="text-title-sm font-medium">No administrators found</p>
                </td></tr>
              ) : filtered.map(user => (
                <tr key={user.id} className="bg-surface-container-lowest hover:bg-surface-container transition-colors border-t border-outline-variant/10">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-title-sm font-bold shadow-sm">
                        {user.username.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-title-sm font-semibold text-on-surface flex items-center gap-1.5">
                          {user.username}
                          <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                        </span>
                        <span className="text-body-sm text-outline">Portal Administrator</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 hidden md:table-cell">
                    <div className="flex items-center gap-1.5 text-body-md text-on-surface">
                      <span className="material-symbols-outlined text-[16px] text-outline">person</span>
                      <span>{user.username}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-label-sm font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Super Administrator
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-success text-label-sm font-semibold">
                      <span className="w-2 h-2 rounded-full bg-success" />
                      Active
                    </span>
                  </td>
                  <td className="py-4 px-4 hidden lg:table-cell">
                    <span className="text-body-sm text-on-surface">{fmtDate(user.created_at)}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Security callout */}
        <div className="p-4 rounded-xl bg-surface-container flex items-start gap-4">
          <div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">lock</span>
          </div>
          <div className="flex flex-col">
            <span className="text-title-sm font-semibold text-on-surface">Cryptographic & Credential Security Standards</span>
            <p className="text-body-sm text-on-surface-variant mt-0.5 leading-relaxed">
              Defined Style employs end-to-end identity federation. Passwords are bcrypt-hashed and never displayed, exposed to administrators, or stored in frontend state. Session tokens are signed JWT and expire on inactivity.
            </p>
          </div>
        </div>
      </div>

      {/* Role Definitions */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-title-lg font-semibold text-on-surface">Role Definitions & Access Matrix</h2>
            <p className="text-body-sm text-on-surface-variant">Standardised privilege scope configured under the Lusaka operations governance mandate.</p>
          </div>
          <span className="text-label-sm bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full font-medium">3 Tiers Active</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ROLE_TIERS.map((t, i) => (
            <div key={i} className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative overflow-hidden hover:shadow-md transition-shadow">
              <div className={`absolute top-0 left-0 right-0 h-1 ${t.color}`} />
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-label-sm font-semibold ${t.badgeColor}`}>{t.tier}</span>
                  <span className={`material-symbols-outlined text-[22px] ${t.iconColor}`}>{t.icon}</span>
                </div>
                <h3 className="text-title-md font-bold text-on-surface">{t.role}</h3>
                <p className="text-body-sm text-on-surface-variant mt-2 leading-relaxed">{t.desc}</p>
                <div className="mt-4 flex flex-col gap-2">
                  {t.perms.map((p, j) => (
                    <div key={j} className="flex items-center gap-2 text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
                      <span>{p}</span>
                    </div>
                  ))}
                  {t.denied.map((d, j) => (
                    <div key={j} className="flex items-center gap-2 text-label-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] text-outline">visibility</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-3 flex items-center justify-between text-label-sm text-outline">
                <span>Members Assigned</span>
                <span className="font-semibold text-on-surface">{i === 0 ? `${users.length} Account${users.length !== 1 ? 's' : ''}` : '0 Accounts'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                </div>
                <h3 className="text-title-md font-bold text-on-surface">Invite Administrator</h3>
              </div>
              <button onClick={() => setShowAdd(false)} className="p-1 rounded-full hover:bg-surface-container text-outline hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-body-sm text-on-surface-variant">Create a new administrator account for the Defined Style Zambia management portal.</p>
            <form onSubmit={handleAdd} className="flex flex-col gap-3">
              {error && (
                <div className="px-4 py-3 rounded-xl bg-error/10 text-error text-body-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  {error}
                </div>
              )}
              <div className="flex flex-col gap-1">
                <label className="text-label-sm text-on-surface font-semibold">Username</label>
                <input
                  required
                  type="text"
                  value={form.username}
                  onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                  className="w-full bg-surface-container-low px-4 py-2.5 rounded-xl text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest"
                  placeholder="e.g. chileshe.mwape"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-label-sm text-on-surface font-semibold">Password</label>
                <input
                  required
                  type="password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full bg-surface-container-low px-4 py-2.5 rounded-xl text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest"
                  placeholder="At least 8 characters"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-label-sm text-on-surface font-semibold">Confirm Password</label>
                <input
                  required
                  type="password"
                  value={form.confirm}
                  onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                  className="w-full bg-surface-container-low px-4 py-2.5 rounded-xl text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest"
                  placeholder="Repeat password"
                />
              </div>
              <div className="p-3 bg-surface-container rounded-lg flex items-center gap-2 text-outline text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-primary">info</span>
                <span>All admin accounts currently have Super Administrator access.</span>
              </div>
              <div className="flex items-center justify-end gap-3 mt-2">
                <button type="button" onClick={() => setShowAdd(false)}
                  className="px-5 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-label-lg transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="px-6 h-10 rounded-full bg-primary-container text-on-primary hover:bg-primary text-label-lg shadow-md transition-all disabled:opacity-50 flex items-center gap-2">
                  {saving && <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>}
                  {saving ? 'Creating…' : 'Create Administrator'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
