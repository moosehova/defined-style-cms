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
  organizer_name: string | null
  rsvp_link: string | null
}

const EMPTY: Omit<Event, 'id'> = {
  title: '', description: '', event_date: '', event_time: '', location: '',
  type: 'Co-organizer', image_url: '', free_entry: true, status: 'upcoming',
  organizer_name: '', rsvp_link: '',
}

function fmtDate(d: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    fetch('/api/events').then(r => r.json()).then(d => { setEvents(Array.isArray(d) ? d : []); setLoading(false) }).catch(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (e: Event) => {
    setForm({ title: e.title, description: e.description || '', event_date: e.event_date?.split('T')[0] || '', event_time: e.event_time || '', location: e.location, type: e.type, image_url: e.image_url || '', free_entry: e.free_entry, status: e.status, organizer_name: e.organizer_name || '', rsvp_link: e.rsvp_link || '' })
    setEditId(e.id); setError(''); setDrawerOpen(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this event? This cannot be undone.')) return
    await fetch(`/api/events/${id}`, { method: 'DELETE' })
    load()
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.title || !form.event_date || !form.location) { setError('Title, date and location are required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/events/${editId}` : '/api/events'
    const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const upcoming = events.filter(e => e.status === 'upcoming').length
  const past = events.filter(e => e.status === 'past').length

  const statusChip = (s: string) => {
    const map: Record<string, string> = {
      upcoming: 'bg-primary-fixed text-primary',
      published: 'bg-success/10 text-success',
      past: 'bg-surface-container text-on-surface-variant',
      draft: 'bg-secondary-container text-on-surface-variant',
    }
    return map[s] || 'bg-surface-container text-on-surface-variant'
  }

  return (
    <div className="flex flex-col w-full pb-6">
      {/* Header */}
      <div className="flex flex-col gap-space-sm mb-space-lg">
        <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
          <span className="text-on-surface font-semibold">Events &amp; Marathons</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">Events &amp; Supported Road Races Manager</h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">Curate and manage Defined Style&apos;s operational role across Zambian athletic runs, community walks and marathons.</p>
          </div>
          <button onClick={openCreate} className="flex items-center gap-space-xs h-10 px-space-lg rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-medium shrink-0">
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>+ Add New Event</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-xl">
        {[
          { label: 'Total Events', value: events.length, icon: 'directions_run' },
          { label: 'Upcoming', value: upcoming, icon: 'event_upcoming' },
          { label: 'Past / Archived', value: past, icon: 'history' },
          { label: 'Free Entry', value: events.filter(e => e.free_entry).length, icon: 'confirmation_number' },
        ].map(c => (
          <div key={c.label} className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">{c.label}</span>
              <span className="material-symbols-outlined text-primary text-[20px]">{c.icon}</span>
            </div>
            <span className="font-display-sm text-display-sm font-bold text-on-surface">{loading ? '—' : c.value}</span>
          </div>
        ))}
      </div>

      {/* Events list */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg">
        {loading ? (
          <div className="flex items-center justify-center py-space-xl text-on-surface-variant font-body-md text-body-md gap-space-sm">
            <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
            Loading events…
          </div>
        ) : events.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-space-xl px-space-md rounded-xl bg-surface-container-low">
            <span className="material-symbols-outlined text-[64px] text-outline mb-space-md">event_busy</span>
            <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">No events yet</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-space-xs">Create your first event to get started.</p>
            <button onClick={openCreate} className="mt-space-lg flex items-center gap-space-xs h-11 px-space-xl rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md font-semibold">
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              Create First Event
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-space-md">
            {events.map(e => (
              <div key={e.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-md rounded-xl bg-surface-container hover:bg-surface-container-low transition-colors">
                <div className="flex items-start gap-space-md min-w-0">
                  {e.image_url ? (
                    <img src={e.image_url} alt={e.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">directions_run</span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-space-xs mb-0.5">
                      <h3 className="font-title-md font-semibold text-on-surface leading-tight">{e.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusChip(e.status)}`}>{e.status}</span>
                      {e.free_entry && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Free</span>}
                    </div>
                    <div className="flex flex-wrap gap-x-space-md gap-y-0.5 text-sm text-on-surface-variant">
                      {e.event_date && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span>{fmtDate(e.event_date)}</span>}
                      {e.location && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span>{e.location}</span>}
                      {e.type && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">verified_user</span>{e.type}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-space-xs shrink-0">
                  <button onClick={() => openEdit(e)} className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-secondary-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm font-medium">
                    <span className="material-symbols-outlined text-[16px]">edit</span>Edit
                  </button>
                  <button onClick={() => handleDelete(e.id)} className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-error-container text-on-error-container hover:bg-error hover:text-on-error transition-colors font-label-sm text-label-sm font-medium">
                    <span className="material-symbols-outlined text-[16px]">delete</span>Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
            <div className="w-screen max-w-2xl bg-surface-container-lowest shadow-2xl flex flex-col">
              {/* Drawer header */}
              <div className="p-space-lg bg-surface-container-low flex items-center justify-between shrink-0">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">flag_circle</span>
                  </div>
                  <div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">{editId ? 'Edit Event' : 'New Event'}</h3>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Fill in the event details below</span>
                  </div>
                </div>
                <button onClick={() => setDrawerOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-space-lg overflow-y-auto flex-1 flex flex-col gap-space-lg">
                {error && <div className="p-space-md rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm">{error}</div>}

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Event Title <span className="text-error">*</span></label>
                  <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. Lusaka City Community 10K Walk" />
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Defined Style&apos;s Role <span className="text-error">*</span></label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30">
                    <option>Organizer</option>
                    <option>Co-organizer</option>
                    <option>Supporting Partner</option>
                    <option>Participant</option>
                    <option>Fitness &amp; Warm-up Support</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md font-semibold text-on-surface">Event Date <span className="text-error">*</span></label>
                    <input required type="date" value={form.event_date} onChange={e => setForm(f => ({ ...f, event_date: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md font-semibold text-on-surface">Start Time</label>
                    <input type="time" value={form.event_time ?? ''} onChange={e => setForm(f => ({ ...f, event_time: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Venue &amp; Location <span className="text-error">*</span></label>
                  <input required value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. Lusaka Showgrounds, Lusaka, Zambia" />
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">External Organizer / Host Entity</label>
                  <input value={form.organizer_name || ''} onChange={e => setForm(f => ({ ...f, organizer_name: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. Zambia Athletics Association" />
                  <p className="text-body-sm text-on-surface-variant">Credit will be visible across race cards and schedule widgets.</p>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Registration / RSVP Link</label>
                  <input type="url" value={form.rsvp_link || ''} onChange={e => setForm(f => ({ ...f, rsvp_link: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="https://..." />
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Description &amp; Schedule Overview</label>
                  <textarea value={form.description || ''} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={4} className="w-full p-space-md rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="Detail the itinerary, race categories, warm-up timing, etc." />
                </div>

                <ImageUpload
                  label="Featured Image"
                  value={form.image_url || ''}
                  onChange={url => setForm(f => ({ ...f, image_url: url }))}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md font-semibold text-on-surface">Status</label>
                    <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30">
                      <option value="draft">Draft</option>
                      <option value="upcoming">Scheduled / Upcoming</option>
                      <option value="published">Published</option>
                      <option value="past">Past / Archived</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md font-semibold text-on-surface">Entry</label>
                    <label className="flex items-center gap-space-sm mt-2 cursor-pointer">
                      <input type="checkbox" checked={form.free_entry} onChange={e => setForm(f => ({ ...f, free_entry: e.target.checked }))} className="w-5 h-5 rounded accent-primary" />
                      <span className="font-body-md text-body-md text-on-surface">Free entry</span>
                    </label>
                  </div>
                </div>
              </form>

              {/* Footer */}
              <div className="p-space-lg bg-surface-container-low flex items-center justify-end gap-space-sm shrink-0 border-t border-surface-container-highest">
                <button type="button" onClick={() => setDrawerOpen(false)} className="h-10 px-space-lg rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-medium">Cancel</button>
                <button onClick={handleSubmit} disabled={saving} className="h-10 px-space-xl rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-semibold flex items-center gap-space-xs disabled:opacity-60">
                  <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
                  {saving ? 'Saving…' : editId ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
