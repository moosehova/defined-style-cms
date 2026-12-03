'use client'
import { useState, useEffect, useRef } from 'react'
import ImageUpload from '../components/ImageUpload'

interface Programme {
  id: number
  name: string
  description: string | null
  full_description: string | null
  type: string
  slug: string | null
  schedule: string | null
  price: string | null
  capacity: number | null
  active: boolean
  image_url: string | null
}

const CATEGORIES = [
  { value: 'flagship', label: 'Flagship Community' },
  { value: 'enterprise', label: 'Enterprise & B2B' },
  { value: 'endurance', label: 'Endurance & Race' },
  { value: 'civic', label: 'Civic & Outreach' },
  { value: 'youth', label: 'Youth & High Performance' },
]

const PRICING_OPTIONS = [
  'Free Community Session',
  'Custom Retainer (Corporate)',
  'Partner Co-organized',
  'Subsidized Ticketed',
  'Complimentary Civic Pass',
]

const EMPTY: Omit<Programme, 'id'> = {
  name: '', description: '', full_description: '', type: 'flagship', slug: '',
  schedule: '', price: 'Free Community Session', capacity: null, active: true, image_url: '',
}

export default function ProgrammesPage() {
  const [programmes, setProgrammes] = useState<Programme[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [savingOrder, setSavingOrder] = useState(false)
  const [orderSaved, setOrderSaved] = useState(false)
  const dragIdx = useRef<number | null>(null)
  const dragOverIdx = useRef<number | null>(null)

  const load = () => {
    setLoading(true)
    fetch('/api/programmes')
      .then(r => r.json())
      .then(d => { setProgrammes(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (p: Programme) => {
    setForm({
      name: p.name, description: p.description || '', full_description: p.full_description || '',
      type: p.type, slug: p.slug || '', schedule: p.schedule || '', price: p.price || '',
      capacity: p.capacity, active: p.active, image_url: p.image_url || '',
    })
    setEditId(p.id); setError(''); setDrawerOpen(true)
  }
  const handleDelete = async (id: number) => {
    if (!confirm('Delete this programme? This cannot be undone.')) return
    await fetch(`/api/programmes/${id}`, { method: 'DELETE' })
    load()
  }
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.name) { setError('Name is required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/programmes/${editId}` : '/api/programmes'
    const res = await fetch(url, {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const field = (key: keyof typeof form, val: string | boolean | number | null) =>
    setForm(f => ({ ...f, [key]: val }))

  const handleDragStart = (idx: number) => { dragIdx.current = idx }
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    dragOverIdx.current = idx
  }
  const handleDrop = () => {
    if (dragIdx.current === null || dragOverIdx.current === null || dragIdx.current === dragOverIdx.current) return
    const reordered = [...programmes]
    const [moved] = reordered.splice(dragIdx.current, 1)
    reordered.splice(dragOverIdx.current, 0, moved)
    setProgrammes(reordered)
    dragIdx.current = null
    dragOverIdx.current = null
    setOrderSaved(false)
  }
  const saveOrder = async () => {
    setSavingOrder(true)
    await fetch('/api/programmes', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ order: programmes.map(p => p.id) }) })
    setSavingOrder(false)
    setOrderSaved(true)
    setTimeout(() => setOrderSaved(false), 3000)
  }

  const catLabel = (v: string) => CATEGORIES.find(c => c.value === v)?.label || v

  const published = programmes.filter(p => p.active).length
  const drafts = programmes.filter(p => !p.active).length

  return (
    <div className="flex flex-col w-full pb-space-xl">
      {/* Header */}
      <div className="flex flex-col gap-space-sm mb-space-lg">
        <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
          <span className="text-on-surface font-semibold">Curriculum &amp; Public Offerings</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">Public Fitness Programmes Manager</h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">Curate, reorder, publish, and manage all core fitness and movement programmes displayed on the public website (/programmes).</p>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <button className="flex items-center gap-space-xs h-10 px-space-md rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg shadow-sm">
              <span className="material-symbols-outlined text-[18px]">visibility</span>
              <span>Preview Page</span>
            </button>
            <button onClick={openCreate} className="flex items-center gap-space-xs h-10 px-space-lg rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-medium">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>+ Create New Programme</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-xl">
        {[
          { label: 'Total Programmes', value: programmes.length, icon: 'fitness_center', sub: 'Configured modules active in system', iconBg: 'bg-secondary-container text-primary' },
          { label: 'Published Online', value: published, icon: 'public', sub: `${published > 0 ? '100%' : '0%'} Live`, iconBg: 'bg-surface-container text-success' },
          { label: 'Draft Programmes', value: drafts, icon: 'edit_document', sub: drafts === 0 ? 'Draft queue clean' : `${drafts} awaiting review`, iconBg: 'bg-surface-container text-warning' },
          { label: 'Default Access', value: '', icon: 'groups', sub: 'Inclusive & Accessible', iconBg: 'bg-tertiary-fixed text-tertiary' },
        ].map((c, i) => (
          <div key={i} className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm relative overflow-hidden">
            <div className="flex items-start justify-between">
              <span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">{c.label}</span>
              <div className={`w-10 h-10 rounded-full ${c.iconBg} flex items-center justify-center`}>
                <span className="material-symbols-outlined text-[20px]">{c.icon}</span>
              </div>
            </div>
            {c.value !== '' && <span className="font-display-sm text-display-sm font-bold text-on-surface">{loading ? '—' : c.value}</span>}
            <p className="text-body-sm text-on-surface-variant">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
        <div className="bg-surface-container-low px-6 py-3 flex items-center text-outline text-label-sm uppercase tracking-wider border-b border-outline-variant/10">
          <div className="w-8 mr-3" />
          <div className="w-6 mr-4 text-center">#</div>
          <div className="flex-1 px-2">Programme Title &amp; Description</div>
          <div className="w-40 hidden md:block px-2">Category</div>
          <div className="w-40 hidden lg:block px-2">Access / Pricing</div>
          <div className="w-24 px-2">Status</div>
          <div className="w-32 px-2">Actions</div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined animate-spin text-[28px]">progress_activity</span>
          </div>
        ) : programmes.length === 0 ? (
          <div className="py-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] mb-3 block">fitness_center</span>
            <p className="text-title-sm font-semibold mb-1">No programmes yet</p>
            <p className="text-body-md">Create your first programme to display on the public website.</p>
            <button onClick={openCreate} className="mt-4 flex items-center gap-space-xs h-10 px-space-xl rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md font-semibold mx-auto">
              <span className="material-symbols-outlined text-[18px]">add_circle</span>Quick Add Programme
            </button>
          </div>
        ) : (
          programmes.map((p, idx) => (
            <div key={p.id}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={e => handleDragOver(e, idx)}
              onDrop={handleDrop}
              className="flex items-center px-6 py-4 border-t border-outline-variant/10 hover:bg-surface-container-low transition-colors group cursor-grab active:cursor-grabbing active:bg-surface-container active:opacity-80">
              <div className="w-8 mr-3 text-on-surface-variant opacity-40 group-hover:opacity-100">
                <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
              </div>
              <div className="w-6 mr-4 text-center text-body-sm text-on-surface-variant font-semibold">{idx + 1}</div>
              <div className="flex-1 px-2 min-w-0">
                <p className="font-title-sm font-semibold text-on-surface truncate">{p.name}</p>
                {p.description && <p className="text-body-sm text-on-surface-variant truncate">{p.description}</p>}
              </div>
              <div className="w-40 hidden md:block px-2">
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">{catLabel(p.type)}</span>
              </div>
              <div className="w-40 hidden lg:block px-2 text-body-sm text-on-surface-variant">
                {p.price || '—'}
              </div>
              <div className="w-24 px-2">
                <span className={`px-2 py-0.5 rounded-full text-label-sm font-semibold ${p.active ? 'bg-success/10 text-success' : 'bg-surface-container text-on-surface-variant'}`}>
                  {p.active ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="w-32 px-2 flex items-center gap-1">
                <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" title="Edit">
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
                <button onClick={async () => {
                  await fetch(`/api/programmes/${p.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...p, active: !p.active }) })
                  load()
                }} className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors" title={p.active ? 'Hide' : 'Publish'}>
                  <span className="material-symbols-outlined text-[18px]">{p.active ? 'visibility_off' : 'visibility'}</span>
                </button>
                <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg text-error hover:bg-error-container transition-colors" title="Delete">
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))
        )}
        {programmes.length > 0 && (
          <div className="px-6 py-3 flex items-center justify-between border-t border-outline-variant/10">
            <span className="flex items-center gap-1 text-body-sm text-on-surface-variant"><span className="material-symbols-outlined text-[14px]">info</span>Display order dictates top-to-bottom arrangement on the client portal.</span>
            <button onClick={saveOrder} disabled={savingOrder} className="flex items-center gap-space-xs h-9 px-space-md rounded-full bg-primary-container text-on-primary hover:opacity-90 transition-all font-label-md text-label-md font-semibold shadow-sm disabled:opacity-60">
              <span className="material-symbols-outlined text-[16px]">{orderSaved ? 'check_circle' : savingOrder ? 'progress_activity' : 'save'}</span>
              {orderSaved ? 'Sequence Saved' : savingOrder ? 'Saving…' : 'Save Sequence'}
            </button>
          </div>
        )}
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
            <div className="w-screen max-w-2xl bg-surface-container-lowest shadow-2xl flex flex-col">
              <div className="p-space-lg bg-surface-container-low flex items-center justify-between shrink-0">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">edit_note</span>
                  </div>
                  <div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">{editId ? 'Edit Programme' : 'Programme Editor'}</h3>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Configure public facing syllabus details and engagement model</span>
                  </div>
                </div>
                <button onClick={() => setDrawerOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-space-lg overflow-y-auto flex-1 flex flex-col gap-space-lg">
                {error && <div className="p-space-md rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm">{error}</div>}

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Programme Title <span className="text-error">*</span></label>
                  <input value={form.name} onChange={e => field('name', e.target.value)} required
                    className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="e.g. Aerobics Mania Public Sessions" />
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">URL Slug</label>
                  <div className="flex items-center rounded-lg bg-surface-container overflow-hidden">
                    <span className="px-space-md py-space-sm text-on-surface-variant font-body-sm text-body-sm border-r border-outline-variant/30 shrink-0">/programmes/</span>
                    <input value={form.slug || ''} onChange={e => field('slug', e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''))}
                      className="flex-1 px-space-md py-space-sm bg-transparent text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none"
                      placeholder="aerobics-mania" />
                  </div>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Programme Category <span className="text-error">*</span></label>
                  <select value={form.type} onChange={e => field('type', e.target.value)}
                    className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30">
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Access &amp; Pricing Structure</label>
                  <select value={form.price || ''} onChange={e => field('price', e.target.value)}
                    className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30">
                    {PRICING_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Short Summary / Excerpt</label>
                  <textarea value={form.description || ''} onChange={e => field('description', e.target.value)} rows={3}
                    className="w-full p-space-md rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    placeholder="Brief description shown in list view and meta description (max 150 chars)" maxLength={150} />
                  <p className="text-body-sm text-on-surface-variant text-right">{(form.description || '').length} / 150</p>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Comprehensive Syllabus &amp; Participant Overview</label>
                  <textarea value={form.full_description || ''} onChange={e => field('full_description', e.target.value)} rows={6}
                    className="w-full p-space-md rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    placeholder="Full programme details, schedule, trainer information, what to bring, etc." />
                </div>

                <div className="grid grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md font-semibold text-on-surface">Schedule / Timing</label>
                    <input value={form.schedule || ''} onChange={e => field('schedule', e.target.value)}
                      className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="e.g. Mon/Wed/Fri 6:00 AM" />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md font-semibold text-on-surface">Capacity</label>
                    <input type="number" value={form.capacity ?? ''} onChange={e => field('capacity', e.target.value ? parseInt(e.target.value) : null)}
                      className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Max participants" min={1} />
                  </div>
                </div>

                <ImageUpload
                  label="Featured Hero Image"
                  value={form.image_url || ''}
                  onChange={url => field('image_url', url)}
                />

                <div className="flex items-center justify-between p-space-md rounded-xl bg-surface-container">
                  <div>
                    <p className="font-label-lg text-label-lg font-semibold text-on-surface">Visible to Public Visitors</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Immediately indexes in the global programmes search and listing directory.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-4">
                    <input type="checkbox" className="sr-only peer" checked={form.active} onChange={e => field('active', e.target.checked)} />
                    <div className="w-11 h-6 bg-outline rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:transition-all" />
                    <span className="ml-2 font-label-md text-label-md text-on-surface">{form.active ? 'Live Active' : 'Hidden Draft'}</span>
                  </label>
                </div>
              </form>

              <div className="p-space-lg bg-surface-container-low flex items-center justify-end gap-space-sm shrink-0 border-t border-surface-container-highest">
                <button type="button" onClick={() => setDrawerOpen(false)} className="h-10 px-space-lg rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-medium">Cancel</button>
                <button onClick={() => { setForm(f => ({ ...f, active: false })); handleSubmit({ preventDefault: () => {} } as React.FormEvent) }} disabled={saving} className="h-10 px-space-md rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim transition-all font-label-lg text-label-lg font-medium disabled:opacity-60">Save as Draft</button>
                <button onClick={handleSubmit} disabled={saving} className="h-10 px-space-xl rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-semibold flex items-center gap-space-xs disabled:opacity-60">
                  <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
                  {saving ? 'Saving…' : editId ? 'Save & Publish Programme' : 'Create & Publish Programme'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
