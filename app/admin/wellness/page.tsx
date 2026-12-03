'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface Programme {
  id: number
  name: string
  description: string | null
  type: string
  schedule: string | null
  price: string | null
  capacity: number | null
  active: boolean
}

const WELLNESS_TYPES = ['corporate', 'outreach', 'nutrition', 'endurance']

const EMPTY: Omit<Programme, 'id'> & { image_url: string } = {
  name: '', description: '', type: 'corporate', schedule: '', price: '', capacity: null, active: true, image_url: '',
}

const TYPE_LABELS: Record<string, string> = {
  corporate: 'Corporate Wellness',
  outreach: 'Community Outreach',
  nutrition: 'Nutrition',
  endurance: 'Endurance Running',
}

export default function WellnessPage() {
  const [programmes, setProgrammes] = useState<Programme[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [activeType, setActiveType] = useState<string>('all')

  const load = () => {
    setLoading(true)
    fetch('/api/programmes')
      .then(r => r.json())
      .then(d => {
        const all = Array.isArray(d) ? d : []
        setProgrammes(all.filter((p: Programme) => WELLNESS_TYPES.includes(p.type)))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (p: Programme & { image_url?: string }) => {
    setForm({ name: p.name, description: p.description || '', type: p.type, schedule: p.schedule || '', price: p.price || '', capacity: p.capacity, active: p.active, image_url: p.image_url || '' })
    setEditId(p.id); setError(''); setDrawerOpen(true)
  }
  const handleDelete = async (id: number) => {
    if (!confirm('Delete this wellness programme? This cannot be undone.')) return
    await fetch(`/api/programmes/${id}`, { method: 'DELETE' })
    load()
  }
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.name) { setError('Name is required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/programmes/${editId}` : '/api/programmes'
    const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const field = (key: keyof typeof form, val: string | boolean | number | null) => setForm(f => ({ ...f, [key]: val }))
  const displayed = activeType === 'all' ? programmes : programmes.filter(p => p.type === activeType)

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-display-sm font-display-sm text-on-surface">Corporate Wellness</h1>
          <p className="text-body-md text-on-surface-variant mt-1">Manage workplace wellness packages, outreach, nutrition and endurance programmes.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 transition-colors shrink-0">
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add Wellness Offering
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {WELLNESS_TYPES.map(t => (
          <div key={t} className="bg-surface-container rounded-2xl p-4">
            <p className="text-display-sm font-bold text-on-surface">{programmes.filter(p => p.type === t).length}</p>
            <p className="text-body-sm text-on-surface-variant">{TYPE_LABELS[t]}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 p-1 rounded-xl bg-surface-container mb-5 max-w-full overflow-x-auto">
        {(['all', ...WELLNESS_TYPES] as const).map(t => (
          <button key={t} onClick={() => setActiveType(t)}
            className={`px-4 py-1.5 rounded-lg text-label-md whitespace-nowrap transition-colors ${activeType === t ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
            {t === 'all' ? `All (${programmes.length})` : `${TYPE_LABELS[t]} (${programmes.filter(p => p.type === t).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">corporate_fare</span>
          <p className="text-body-lg">No wellness programmes yet. Add your first offering.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {displayed.map(p => (
            <div key={p.id} className="bg-surface-container rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-title-md font-semibold text-on-surface">{p.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">{TYPE_LABELS[p.type] || p.type}</span>
                    <span className={`px-2 py-0.5 rounded-full text-label-sm ${p.active ? 'bg-success/10 text-success' : 'bg-error-container text-on-error-container'}`}>
                      {p.active ? 'Published' : 'Unpublished'}
                    </span>
                  </div>
                  {p.description && <p className="text-body-sm text-on-surface-variant mt-1 line-clamp-2">{p.description}</p>}
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    {p.schedule && <span className="text-label-sm text-on-surface-variant flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span>{p.schedule}</span>}
                    {p.price && <span className="text-label-sm text-on-surface-variant flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">payments</span>{p.price}</span>}
                    {p.capacity && <span className="text-label-sm text-on-surface-variant flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">group</span>{p.capacity} max</span>}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <button onClick={() => openEdit(p)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary-container text-on-surface text-label-sm font-medium hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-[16px]">edit</span>Edit Content
                </button>
                <button onClick={() => openEdit(p)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface text-label-sm font-medium hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-[16px]">photo_camera</span>Replace Image
                </button>
                <button onClick={async () => { await fetch(`/api/programmes/${p.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...p, active: !p.active }) }); load() }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant text-label-sm font-medium hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-[16px]">{p.active ? 'visibility_off' : 'visibility'}</span>{p.active ? 'Hide' : 'Show'}
                </button>
                {p.active && (
                  <button onClick={async () => { await fetch(`/api/programmes/${p.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...p, active: false }) }); load() }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant text-label-sm font-medium hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-[16px]">unpublished</span>Unpublish
                  </button>
                )}
                <button onClick={() => handleDelete(p.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-error-container text-on-error-container text-label-sm font-medium hover:bg-error hover:text-on-error transition-colors">
                  <span className="material-symbols-outlined text-[16px]">delete</span>Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Corporate Booking Enquiry Form Settings */}
      <div className="mt-8 bg-surface-container rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px] text-on-secondary-container">corporate_fare</span>
          </div>
          <div>
            <h2 className="text-title-md font-semibold text-on-surface">Corporate Booking Enquiry Form Settings</h2>
            <p className="text-body-sm text-on-surface-variant">Configure the corporate wellness enquiry form on the public website.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-surface-container-low rounded-xl p-4 flex items-start gap-3">
            <span className="material-symbols-outlined text-[20px] text-primary mt-0.5">settings</span>
            <div>
              <p className="text-label-md font-semibold text-on-surface">Enquiry Form</p>
              <p className="text-body-sm text-on-surface-variant mt-0.5">The corporate booking form is active and accepting new enquiries from companies.</p>
              <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-success/10 text-success text-label-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />Active
              </span>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-start gap-3">
            <span className="material-symbols-outlined text-[20px] text-secondary mt-0.5">notifications</span>
            <div>
              <p className="text-label-md font-semibold text-on-surface">Enquiry Notifications</p>
              <p className="text-body-sm text-on-surface-variant mt-0.5">New corporate enquiries are logged under <strong>Partnership Enquiries</strong> in Interactions &amp; Logs.</p>
            </div>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-full max-w-lg bg-surface h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant">
              <h2 className="text-title-lg font-semibold text-on-surface">{editId ? 'Edit Wellness Offering' : 'New Wellness Offering'}</h2>
              <button onClick={() => setDrawerOpen(false)} className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {error && <p className="text-error text-body-sm bg-error-container rounded-xl px-4 py-3">{error}</p>}
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Name *</label>
                <input value={form.name} onChange={e => field('name', e.target.value)} required
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Executive Wellness Package" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Type *</label>
                <select value={form.type} onChange={e => field('type', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary">
                  {WELLNESS_TYPES.map(t => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Description</label>
                <textarea value={form.description || ''} onChange={e => field('description', e.target.value)} rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Brief description of the offering" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Schedule / Availability</label>
                <input value={form.schedule || ''} onChange={e => field('schedule', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Weekdays 7:00 AM – 5:00 PM" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-label-md font-semibold text-on-surface mb-1.5">Price / Package</label>
                  <input value={form.price || ''} onChange={e => field('price', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g. K2,500/month" />
                </div>
                <div>
                  <label className="block text-label-md font-semibold text-on-surface mb-1.5">Capacity</label>
                  <input type="number" value={form.capacity ?? ''} onChange={e => field('capacity', e.target.value ? parseInt(e.target.value) : null)}
                    className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Max participants" min={1} />
                </div>
              </div>
              <ImageUpload label="Programme Image" value={form.image_url} onChange={url => field('image_url', url)} />
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={e => field('active', e.target.checked)} className="w-5 h-5 rounded accent-primary" />
                <span className="text-body-md text-on-surface">Active (visible on website)</span>
              </label>
            </form>
            <div className="px-6 py-5 border-t border-outline-variant flex gap-3">
              <button type="button" onClick={() => setDrawerOpen(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-outline text-on-surface font-semibold hover:bg-surface-container transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={saving}
                className="flex-1 px-4 py-3 rounded-xl bg-primary text-on-primary font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors">
                {saving ? 'Saving…' : editId ? 'Save Changes' : 'Add Offering'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
