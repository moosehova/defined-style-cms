'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface AerobicsSession {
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

interface Registration {
  id: number
  event_id: number
  full_name: string
  email: string
  phone: string | null
  province: string | null
  created_at: string
}

const EMPTY: Omit<AerobicsSession, 'id'> = {
  title: '', description: '', event_date: '', event_time: '', location: '', type: 'aerobics', image_url: '', free_entry: true, status: 'upcoming',
}

const DISCIPLINES = ['Aerobics', 'Zumba', 'Dance Fitness', 'HIIT', 'Body Conditioning']
const PROVINCES = ['All Locations', 'Lusaka Province', 'Copperbelt', 'Southern', 'Central', 'Eastern', 'Northern', 'Western', 'North-Western', 'Muchinga', 'Luapula']

function SessionCode(title: string, date: string) {
  const prefix = title.substring(0, 3).toUpperCase()
  const yr = date ? new Date(date).getFullYear().toString().slice(-2) : '00'
  const mn = date ? String(new Date(date).getMonth() + 1).padStart(2, '0') : '00'
  return `${prefix}-${yr}${mn}`
}

function fmtDate(d: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AerobicsPage() {
  const [sessions, setSessions] = useState<AerobicsSession[]>([])
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  const [regsLoading, setRegsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('sessions')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [locationFilter, setLocationFilter] = useState('All Locations')
  const [movementSettings, setMovementSettings] = useState({ auto_sms: false, default_discipline: 'Aerobics', default_capacity: 500, registration_model: 'open' })
  const [settingsSaving, setSettingsSaving] = useState(false)
  const [settingsSaved, setSettingsSaved] = useState(false)

  const load = () => {
    setLoading(true)
    fetch('/api/events').then(r => r.json()).then(d => {
      const all = Array.isArray(d) ? d : []
      setSessions(all.filter((e: AerobicsSession) => e.type === 'aerobics'))
      setLoading(false)
    }).catch(() => setLoading(false))
  }
  const loadRegistrations = () => {
    setRegsLoading(true)
    fetch('/api/registrations').then(r => r.json()).then(d => { setRegistrations(Array.isArray(d) ? d : []); setRegsLoading(false) }).catch(() => setRegsLoading(false))
  }
  const loadMovementSettings = () => {
    fetch('/api/page-content/aerobics-movement-settings').then(r => r.json()).then(d => {
      if (d && typeof d === 'object' && Object.keys(d).length > 0) setMovementSettings(prev => ({ ...prev, ...d }))
    }).catch(() => {})
  }
  useEffect(() => { load(); loadMovementSettings() }, [])
  useEffect(() => { if (activeTab === 'roster') loadRegistrations() }, [activeTab])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (e: AerobicsSession) => {
    setForm({ title: e.title, description: e.description || '', event_date: e.event_date?.slice(0, 10) || '', event_time: e.event_time || '', location: e.location, type: e.type, image_url: e.image_url || '', free_entry: e.free_entry, status: e.status })
    setEditId(e.id); setError(''); setDrawerOpen(true)
  }
  const handleDelete = async (id: number) => {
    if (!confirm('Delete this aerobics session? This cannot be undone.')) return
    await fetch(`/api/events/${id}`, { method: 'DELETE' }); load()
  }
  const handleMarkCompleted = async (id: number) => {
    await fetch(`/api/events/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'past' }) }); load()
  }
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.title || !form.event_date || !form.location) { setError('Title, date and location are required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/events/${editId}` : '/api/events'
    const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, type: 'aerobics' }) })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }
  const handleSaveSettings = async () => {
    setSettingsSaving(true)
    await fetch('/api/page-content/aerobics-movement-settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(movementSettings) })
    setSettingsSaving(false); setSettingsSaved(true); setTimeout(() => setSettingsSaved(false), 3000)
  }
  const field = (key: keyof typeof form, val: string | boolean) => setForm(f => ({ ...f, [key]: val }))

  const upcoming = sessions.filter(e => e.status === 'upcoming')
  const past = sessions.filter(e => e.status !== 'upcoming')
  const filteredRegs = locationFilter === 'All Locations' ? registrations : registrations.filter(r => r.province === locationFilter)

  const TABS = [
    { key: 'sessions', label: 'Upcoming & Active Sessions', icon: 'event_upcoming' },
    { key: 'roster', label: 'Participant Registrations Roster', icon: 'group' },
    { key: 'archive', label: 'Historical Archive Editions', icon: 'archive' },
    { key: 'settings', label: 'Movement Settings', icon: 'tune' },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-display-sm font-display-sm text-on-surface">Aerobics Mania</h1>
            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-medium">Community Programme</span>
          </div>
          <p className="text-body-md text-on-surface-variant">Manage community mass aerobics sessions and participant rosters.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 transition-colors shrink-0">
          <span className="material-symbols-outlined text-[20px]">add_circle</span>
          Create Aerobics Session
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Sessions', value: sessions.length, icon: 'event' },
          { label: 'Upcoming', value: upcoming.length, icon: 'event_upcoming' },
          { label: 'Completed', value: past.length, icon: 'check_circle' },
          { label: 'Free Entry', value: sessions.filter(e => e.free_entry).length, icon: 'how_to_reg' },
        ].map(c => (
          <div key={c.label} className="bg-surface-container rounded-2xl p-4">
            <span className="material-symbols-outlined text-primary text-[20px] mb-1 block">{c.icon}</span>
            <p className="text-display-sm font-bold text-on-surface">{loading ? '—' : c.value}</p>
            <p className="text-body-sm text-on-surface-variant">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-1 p-1 rounded-2xl bg-surface-container mb-6">
        {TABS.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-label-md whitespace-nowrap transition-all font-medium ${activeTab === tab.key ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
            <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Upcoming & Active Sessions */}
      {activeTab === 'sessions' && (
        loading ? (
          <div className="text-on-surface-variant text-body-md flex items-center gap-2 py-10 justify-center">
            <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
          </div>
        ) : upcoming.length === 0 ? (
          <div className="text-center py-16 text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] mb-3 block">fitness_center</span>
            <p className="text-body-lg">No upcoming sessions. Create the first one.</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {upcoming.map(e => (
              <div key={e.id} className="bg-surface-container rounded-2xl p-5">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
                    {e.image_url ? <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" /> : <span className="material-symbols-outlined text-[28px] text-primary">fitness_center</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-title-md font-semibold text-on-surface">{e.title}</h3>
                      <span className="px-2 py-0.5 rounded-full text-label-sm bg-primary/10 text-primary font-mono">{SessionCode(e.title, e.event_date)}</span>
                      <span className={`px-2 py-0.5 rounded-full text-label-sm ${e.free_entry ? 'bg-primary-fixed text-primary' : 'bg-secondary-container text-on-secondary-container'}`}>{e.free_entry ? 'Free Entry' : 'Paid'}</span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-label-sm text-on-surface-variant">
                      {e.event_date && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span>{fmtDate(e.event_date)}</span>}
                      {e.event_time && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span>{e.event_time}</span>}
                      {e.location && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span>{e.location}</span>}
                    </div>
                    {e.description && <p className="text-body-sm text-on-surface-variant mt-1 line-clamp-2">{e.description}</p>}
                    <div className="flex flex-wrap gap-2 mt-3">
                      <button onClick={() => openEdit(e)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary-container text-on-surface text-label-sm font-medium hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-[16px]">edit</span>Edit Details
                      </button>
                      <button onClick={() => setActiveTab('roster')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface text-label-sm font-medium hover:bg-surface-container-highest transition-colors">
                        <span className="material-symbols-outlined text-[16px]">group</span>Manage Roster
                      </button>
                      <button onClick={() => handleMarkCompleted(e.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant text-label-sm font-medium hover:bg-surface-container-highest transition-colors">
                        <span className="material-symbols-outlined text-[16px]">check_circle</span>Mark Completed
                      </button>
                      <button onClick={() => handleDelete(e.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-error-container text-on-error-container text-label-sm font-medium hover:bg-error hover:text-on-error transition-colors">
                        <span className="material-symbols-outlined text-[16px]">delete</span>Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* TAB 2: Participant Registrations Roster */}
      {activeTab === 'roster' && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-title-lg font-semibold text-on-surface">Registrations Feed</h2>
              <p className="text-body-sm text-on-surface-variant mt-0.5">{regsLoading ? '—' : filteredRegs.length} registrations{locationFilter !== 'All Locations' ? ` in ${locationFilter}` : ''}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)} className="appearance-none bg-surface-container pl-4 pr-9 py-2 rounded-xl text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30">
                  {PROVINCES.map(p => <option key={p}>{p}</option>)}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-2.5 text-outline text-[18px] pointer-events-none">expand_more</span>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary-container text-on-secondary-container text-label-md font-medium hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-[18px]">download</span>Export CSV
              </button>
            </div>
          </div>
          {regsLoading ? (
            <div className="flex items-center gap-2 text-on-surface-variant py-10 justify-center">
              <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading registrations…
            </div>
          ) : filteredRegs.length === 0 ? (
            <div className="text-center py-16 text-on-surface-variant">
              <span className="material-symbols-outlined text-[48px] mb-3 block">group_off</span>
              <p className="text-body-lg">No registrations found{locationFilter !== 'All Locations' ? ` for ${locationFilter}` : ''}.</p>
            </div>
          ) : (
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden">
              <div className="bg-surface-container px-5 py-3 grid grid-cols-12 text-label-sm uppercase tracking-wider text-outline font-semibold">
                <div className="col-span-4">Participant</div>
                <div className="col-span-3 hidden sm:block">Contact</div>
                <div className="col-span-3">Province</div>
                <div className="col-span-2">Registered</div>
              </div>
              {filteredRegs.map((r, idx) => (
                <div key={r.id} className={`px-5 py-4 grid grid-cols-12 items-center border-t border-outline-variant/10 hover:bg-surface-container/50 transition-colors ${idx % 2 === 1 ? 'bg-surface-container/20' : ''}`}>
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-label-sm shrink-0">
                      {r.full_name.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-title-sm font-semibold text-on-surface truncate">{r.full_name}</span>
                  </div>
                  <div className="col-span-3 hidden sm:block text-body-sm text-on-surface-variant truncate">{r.email}</div>
                  <div className="col-span-3 text-body-sm text-on-surface-variant">{r.province || '—'}</div>
                  <div className="col-span-2 text-body-sm text-on-surface-variant">{fmtDate(r.created_at)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Historical Archive */}
      {activeTab === 'archive' && (
        <div>
          <h2 className="text-title-lg font-semibold text-on-surface mb-5">Historical Archive Editions</h2>
          {loading ? (
            <div className="flex items-center gap-2 text-on-surface-variant py-10 justify-center">
              <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
            </div>
          ) : past.length === 0 ? (
            <div className="text-center py-16 text-on-surface-variant">
              <span className="material-symbols-outlined text-[48px] mb-3 block">archive</span>
              <p className="text-body-lg">No completed sessions in the archive yet.</p>
            </div>
          ) : (
            <div className="grid gap-3">
              {past.map(e => (
                <div key={e.id} className="bg-surface-container rounded-2xl p-5 opacity-80 hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px] text-on-surface-variant">fitness_center</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-title-sm font-semibold text-on-surface">{e.title}</h3>
                        <span className="px-2 py-0.5 rounded-full text-label-sm bg-surface-container-high text-on-surface-variant">Completed</span>
                        <span className="px-2 py-0.5 rounded-full text-label-sm bg-primary/10 text-primary font-mono">{SessionCode(e.title, e.event_date)}</span>
                      </div>
                      <div className="flex flex-wrap gap-3 mt-1 text-label-sm text-on-surface-variant">
                        {e.event_date && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span>{fmtDate(e.event_date)}</span>}
                        {e.location && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span>{e.location}</span>}
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => openEdit(e)} className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button onClick={() => handleDelete(e.id)} className="p-2 rounded-lg text-error hover:bg-error-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Movement Settings */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-title-lg font-semibold text-on-surface">Movement Settings</h2>
              <p className="text-body-sm text-on-surface-variant mt-0.5">Configure default policies for Aerobics Mania sessions.</p>
            </div>
            <div className="flex items-center gap-3">
              {settingsSaved && <span className="flex items-center gap-1 text-success text-label-md"><span className="material-symbols-outlined text-[18px]">check_circle</span>Saved</span>}
              <button onClick={handleSaveSettings} disabled={settingsSaving} className="flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-on-primary font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors">
                <span className="material-symbols-outlined text-[18px]">{settingsSaving ? 'progress_activity' : 'save'}</span>
                {settingsSaving ? 'Saving…' : 'Save Settings'}
              </button>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-surface-container rounded-2xl p-5 space-y-5">
              <h3 className="text-title-sm font-semibold text-on-surface">Session Defaults</h3>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Default Discipline</label>
                <select value={movementSettings.default_discipline} onChange={e => setMovementSettings(s => ({ ...s, default_discipline: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary">
                  {DISCIPLINES.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Default Participant Capacity</label>
                <input type="number" value={movementSettings.default_capacity} onChange={e => setMovementSettings(s => ({ ...s, default_capacity: parseInt(e.target.value) || 500 }))}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  min={1} placeholder="500" />
              </div>
              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Registration Model</label>
                <select value={movementSettings.registration_model} onChange={e => setMovementSettings(s => ({ ...s, registration_model: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="open">Open Registration (no capacity limit enforced)</option>
                  <option value="capped">Capped Registration (enforces capacity limit)</option>
                  <option value="invite">Invite Only</option>
                </select>
              </div>
            </div>
            <div className="bg-surface-container rounded-2xl p-5">
              <h3 className="text-title-sm font-semibold text-on-surface mb-4">Automation</h3>
              <label className="flex items-start gap-4 cursor-pointer">
                <div className="relative mt-0.5 shrink-0">
                  <input type="checkbox" checked={movementSettings.auto_sms} onChange={e => setMovementSettings(s => ({ ...s, auto_sms: e.target.checked }))} className="sr-only peer" />
                  <div className="w-11 h-6 bg-outline-variant rounded-full peer-checked:bg-primary transition-colors" />
                  <div className="absolute top-0.5 left-0.5 bg-surface w-5 h-5 rounded-full shadow transition-transform peer-checked:translate-x-5" />
                </div>
                <div>
                  <span className="block text-body-md font-semibold text-on-surface">Auto-confirmation SMS</span>
                  <span className="text-body-sm text-on-surface-variant">Automatically dispatch SMS confirmation to registered participants</span>
                </div>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Drawer */}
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
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Venue &amp; Location *</label>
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
                  <option value="past">Completed</option>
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
                className="flex-1 px-4 py-3 rounded-xl border border-outline text-on-surface font-semibold hover:bg-surface-container transition-colors">Cancel</button>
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
