'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface StaffMember {
  id: number
  name: string
  role: string | null
  bio: string | null
  photo_url: string | null
  sort_order: number
  active: boolean
}

const EMPTY: Omit<StaffMember, 'id'> = {
  name: '', role: '', bio: '', photo_url: '', sort_order: 0, active: true,
}

export default function TeamPage() {
  const [staff, setStaff] = useState<StaffMember[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    fetch('/api/staff')
      .then(r => r.json())
      .then(d => { setStaff(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (s: StaffMember) => {
    setForm({ name: s.name, role: s.role || '', bio: s.bio || '', photo_url: s.photo_url || '', sort_order: s.sort_order, active: s.active })
    setEditId(s.id); setError(''); setDrawerOpen(true)
  }
  const handleDelete = async (id: number) => {
    if (!confirm('Remove this team member? This cannot be undone.')) return
    await fetch(`/api/staff/${id}`, { method: 'DELETE' })
    load()
  }
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.name) { setError('Name is required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/staff/${editId}` : '/api/staff'
    const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const field = (key: keyof typeof form, val: string | boolean | number) => setForm(f => ({ ...f, [key]: val }))

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-display-sm font-display-sm text-on-surface">Team & Staff</h1>
          <p className="text-body-md text-on-surface-variant mt-1">Manage the team members shown on the About Us page.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 transition-colors shrink-0">
          <span className="material-symbols-outlined text-[20px]">person_add</span>
          Add Team Member
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Team Members', value: staff.length },
          { label: 'Active', value: staff.filter(s => s.active).length },
          { label: 'With Photo', value: staff.filter(s => s.photo_url).length },
        ].map(card => (
          <div key={card.label} className="bg-surface-container rounded-2xl p-4">
            <p className="text-display-sm font-bold text-on-surface">{card.value}</p>
            <p className="text-body-sm text-on-surface-variant">{card.label}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : staff.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">group</span>
          <p className="text-body-lg">No team members yet. Add your first member.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {staff.map(s => (
            <div key={s.id} className="bg-surface-container rounded-2xl p-5 flex items-center gap-4">
              {s.photo_url ? (
                <img src={s.photo_url} alt={s.name} className="w-14 h-14 rounded-full object-cover shrink-0 shadow-sm" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-xl">{s.name[0]}</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-title-md font-semibold text-on-surface">{s.name}</h3>
                  {s.role && <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">{s.role}</span>}
                  {!s.active && <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-label-sm">Hidden</span>}
                  <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-sm">Order #{s.sort_order}</span>
                </div>
                {s.bio && <p className="text-body-sm text-on-surface-variant mt-1 line-clamp-2">{s.bio}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => openEdit(s)} className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button onClick={() => handleDelete(s.id)} className="p-2 rounded-lg text-error hover:bg-error-container transition-colors">
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-full max-w-lg bg-surface h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant">
              <h2 className="text-title-lg font-semibold text-on-surface">{editId ? 'Edit Team Member' : 'Add Team Member'}</h2>
              <button onClick={() => setDrawerOpen(false)} className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {error && <p className="text-error text-body-sm bg-error-container rounded-xl px-4 py-3">{error}</p>}
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Full Name *</label>
                <input value={form.name} onChange={e => field('name', e.target.value)} required
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Makungo Muyembe" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Role / Title</label>
                <input value={form.role || ''} onChange={e => field('role', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Founder & Head Coach" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Bio</label>
                <textarea value={form.bio || ''} onChange={e => field('bio', e.target.value)} rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Brief biography or description" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Display Order</label>
                <input type="number" value={form.sort_order} onChange={e => field('sort_order', parseInt(e.target.value) || 0)} min={0}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0 = first" />
              </div>
              <ImageUpload label="Photo" value={form.photo_url || ''} onChange={url => field('photo_url', url)} />
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={e => field('active', e.target.checked)} className="w-5 h-5 rounded accent-primary" />
                <span className="text-body-md text-on-surface">Visible on website</span>
              </label>
            </form>
            <div className="px-6 py-5 border-t border-outline-variant flex gap-3">
              <button type="button" onClick={() => setDrawerOpen(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-outline text-on-surface font-semibold hover:bg-surface-container transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={saving}
                className="flex-1 px-4 py-3 rounded-xl bg-primary text-on-primary font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors">
                {saving ? 'Saving…' : editId ? 'Save Changes' : 'Add Member'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
