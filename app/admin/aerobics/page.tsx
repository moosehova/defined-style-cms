'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface Event {
  id: number
  title: string
  description: string | null
  event_date: string
  event_time: string | null
  location: string
  type: string
  image_url: string | null
  free_entry: boolean
  status: string
}

const EMPTY: Omit<Event, 'id'> = {
  title: '', description: '', event_date: '', event_time: '', location: '', type: 'aerobics', image_url: '', free_entry: true, status: 'upcoming',
}

function fmtDate(d: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AerobicsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    fetch('/api/events')
      .then(r => r.json())
      .then(d => {
        const all = Array.isArray(d) ? d : []
        setEvents(all.filter((e: Event) => e.type === 'aerobics'))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (e: Event) => {
    setForm({ title: e.title, description: e.description || '', event_date: e.event_date?.slice(0, 10) || '', event_time: e.event_time || '', location: e.location, type: e.type, image_url: e.image_url || '', free_entry: e.free_entry, status: e.status })
    setEditId(e.id); setError(''); setDrawerOpen(true)
  }
  const handleDelete = async (id: number) => {
    if (!confirm('Delete this aerobics session? This cannot be undone.')) return
    await fetch(`/api/events/${id}`, { method: 'DELETE' })
    load()
  }
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.title || !form.event_date || !form.location) { setError('Title, date and location are required.'); return }
    setSaving(true); setError('')
    const payload = { ...form, type: 'aerobics' }
    const url = editId ? `/api/events/${editId}` : '/api/events'
    const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const field = (key: keyof typeof form, val: string | boolean) => setForm(f => ({ ...f, [key]: val }))

  const upcoming = events.filter(e => e.status === 'upcoming')
  const past = events.filter(e => e.status !== 'upcoming')

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-display-sm font-display-sm text-on-surface">Aerobics Mania</h1>
            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-medium">Community Programme</span>
          </div>
          <p className="text-body-md text-on-surface-variant">Manage community mass aerobics sessions and events.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 transition-colors shrink-0">
          <span className="material-symbols-outlined text-[20px]">add_circle</span>
          Create Aerobics Session
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Sessions', value: events.length, icon: 'event' },
          { label: 'Upcoming', value: upcoming.length, icon: 'event_upcoming' },
          { label: 'Past', value: past.length, icon: 'history' },
          { label: 'Free Entry', value: events.filter(e => e.free_entry).length, icon: 'how_to_reg' },
        ].map(c => (
          <div key={c.label} className="bg-surface-container rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="material-symbols-outlined text-primary text-[20px]">{c.icon}</span>
            </div>
            <p className="text-display-sm font-bold text-on-surface">{loading ? '—' : c.value}</p>
            <p className="text-body-sm text-on-surface-variant">{c.label}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">fitness_center</span>
          <p className="text-body-lg">No aerobics sessions yet. Create the first one.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {upcoming.length > 0 && (
            <div>
              <h2 className="text-title-md font-semibold text-on-surface mb-3">Upcoming Sessions</h2>
              <div className="grid gap-3">
                {upcoming.map(e => (
                  <div key={e.id} className="bg-surface-container rounded-2xl p-5 flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
                      {e.image_url ? <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" /> : <span className="material-symbols-outlined text-[28px] text-primary">fitness_center</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-title-md font-semibold text-on-surface">{e.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-label-sm ${e.free_entry ? 'bg-primary-fixed text-primary' : 'bg-secondary-container text-on-secondary-container'}`}>{e.free_entry ? 'Free Entry' : 'Paid'}</span>
                      </div>
                      <div className="flex flex-wrap gap-3 mt-1 text-label-sm text-on-surface-variant">
                        {e.event_date && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span>{fmtDate(e.event_date)}</span>}
                        {e.event_time && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span>{e.event_time}</span>}
                        {e.location && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span>{e.location}</span>}
                      </div>
                      {e.description && <p className="text-body-sm text-on-surface-variant mt-1 line-clamp-2">{e.description}</p>}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => openEdit(e)} className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors" title="Edit">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button onClick={() => handleDelete(e.id)} className="p-2 rounded-lg text-error hover:bg-error-container transition-colors" title="Delete">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {past.length > 0 && (
            <div>
              <h2 className="text-title-md font-semibold text-on-surface mb-3">Past Sessions</h2>
              <div className="grid gap-3">
                {past.map(e => (
                  <div key={e.id} className="bg-surface-container rounded-2xl p-5 flex items-start gap-4 opacity-70">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-title-md font-semibold text-on-surface">{e.title}</h3>
                      <div className="flex flex-wrap gap-3 mt-1 text-label-sm text-on-surface-variant">
                        {e.event_date && <span>{fmtDate(e.event_date)}</span>}
                        {e.location && <span>{e.location}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => openEdit(e)} className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button onClick={() => handleDelete(e.id)} className="p-2 rounded-lg text-error hover:bg-error-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-full max-w-lg bg-surface h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant">
              <h2 className="text-title-lg font-semibold text-on-surface">{editId ? 'Edit Session' : 'New Aerobics Session'}</h2>
              <button onClick={() => setDrawerOpen(false)} className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {error && <p className="text-error text-body-sm bg-error-container rounded-xl px-4 py-3">{error}</p>}
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Session Title *</label>
                <input value={form.title} onChange={e => field('title', e.target.value)} required
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Aerobics Mania — Lusaka Oct 2026" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-label-md font-semibold text-on-surface mb-1.5">Date *</label>
                  <input type="date" value={form.event_date} onChange={e => field('event_date', e.target.value)} required
                    className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-label-md font-semibold text-on-surface mb-1.5">Time</label>
                  <input type="time" value={form.event_time ?? ''} onChange={e => field('event_time', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Location *</label>
                <input value={form.location} onChange={e => field('location', e.target.value)} required
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Independence Stadium, Lusaka" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Description</label>
                <textarea value={form.description || ''} onChange={e => field('description', e.target.value)} rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Brief description of the session" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Status</label>
                <select value={form.status} onChange={e => field('status', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <ImageUpload label="Session Image" value={form.image_url as string || ''} onChange={url => field('image_url', url)} />
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.free_entry} onChange={e => field('free_entry', e.target.checked)} className="w-5 h-5 rounded accent-primary" />
                <span className="text-body-md text-on-surface">Free entry (no registration fee)</span>
              </label>
            </form>
            <div className="px-6 py-5 border-t border-outline-variant flex gap-3">
              <button type="button" onClick={() => setDrawerOpen(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-outline text-on-surface font-semibold hover:bg-surface-container transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={saving}
                className="flex-1 px-4 py-3 rounded-xl bg-primary text-on-primary font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors">
                {saving ? 'Saving…' : editId ? 'Save Changes' : 'Create Session'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
