'use client'
import { useState, useEffect } from 'react'

interface Partner {
  id: number
  name: string
  tier: string
  logo_url: string | null
  website: string | null
  active: boolean
  sort_order: number
}

const TIERS = ['institutional', 'corporate', 'community']

const EMPTY: Omit<Partner, 'id'> = {
  name: '', tier: 'community', logo_url: '', website: '', active: true, sort_order: 0,
}

export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    fetch('/api/partners')
      .then(r => r.json())
      .then(d => { setPartners(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => {
    const nextOrder = partners.length > 0 ? Math.max(...partners.map(p => p.sort_order)) + 1 : 0
    setForm({ ...EMPTY, sort_order: nextOrder }); setEditId(null); setError(''); setDrawerOpen(true)
  }
  const openEdit = (p: Partner) => {
    setForm({ name: p.name, tier: p.tier, logo_url: p.logo_url || '', website: p.website || '', active: p.active, sort_order: p.sort_order })
    setEditId(p.id); setError(''); setDrawerOpen(true)
  }
  const handleDelete = async (id: number) => {
    if (!confirm('Delete this partner? This cannot be undone.')) return
    await fetch(`/api/partners/${id}`, { method: 'DELETE' })
    load()
  }
  const handleReorder = async (p: Partner, dir: 'up' | 'down') => {
    const sorted = [...partners].sort((a, b) => a.sort_order - b.sort_order)
    const idx = sorted.findIndex(x => x.id === p.id)
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1
    if (swapIdx < 0 || swapIdx >= sorted.length) return
    const swap = sorted[swapIdx]
    await Promise.all([
      fetch(`/api/partners/${p.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...p, sort_order: swap.sort_order }) }),
      fetch(`/api/partners/${swap.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...swap, sort_order: p.sort_order }) }),
    ])
    load()
  }
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.name) { setError('Name is required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/partners/${editId}` : '/api/partners'
    const res = await fetch(url, {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const field = (key: keyof typeof form, val: string | boolean | number) =>
    setForm(f => ({ ...f, [key]: val }))

  const tierColor = (t: string) => ({
    institutional: 'bg-primary-container text-on-primary-container',
    corporate: 'bg-secondary-container text-on-secondary-container',
    community: 'bg-tertiary-container text-on-tertiary-container',
  }[t] ?? 'bg-surface-container text-on-surface-variant')

  const sortedPartners = [...partners].sort((a, b) => a.sort_order - b.sort_order)

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-display-sm font-display-sm text-on-surface">Partners & Sponsors</h1>
          <p className="text-body-md text-on-surface-variant mt-1">{partners.length} partner{partners.length !== 1 ? 's' : ''} total</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add Partner
        </button>
      </div>

      {/* Stats by tier */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {TIERS.map(t => (
          <div key={t} className="bg-surface-container rounded-2xl p-4">
            <p className="text-display-sm font-bold text-on-surface">{partners.filter(p => p.tier === t).length}</p>
            <p className="text-body-sm text-on-surface-variant capitalize">{t}</p>
          </div>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="text-on-surface-variant text-body-md">Loading…</div>
      ) : sortedPartners.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">handshake</span>
          <p className="text-body-lg">No partners yet. Add your first one.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {sortedPartners.map((p, idx) => (
            <div key={p.id} className="bg-surface-container rounded-2xl p-5 flex items-center gap-4">
              {/* Logo */}
              <div className="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center flex-shrink-0 overflow-hidden">
                {p.logo_url ? (
                  <img src={p.logo_url} alt={p.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="material-symbols-outlined text-[28px] text-outline">domain</span>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-title-md font-semibold text-on-surface">{p.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-label-sm capitalize ${tierColor(p.tier)}`}>{p.tier}</span>
                  {!p.active && <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-label-sm">Inactive</span>}
                </div>
                {p.website && (
                  <a href={p.website} target="_blank" rel="noreferrer" className="text-label-sm text-primary hover:underline mt-0.5 block truncate">{p.website}</a>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={() => handleReorder(p, 'up')} disabled={idx === 0}
                  className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30" title="Move up">
                  <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                </button>
                <button onClick={() => handleReorder(p, 'down')} disabled={idx === sortedPartners.length - 1}
                  className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30" title="Move down">
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </button>
                <button onClick={() => openEdit(p)} className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" title="Edit">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button onClick={() => handleDelete(p.id)} className="p-2 rounded-lg text-error hover:bg-error-container transition-colors" title="Delete">
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-full max-w-lg bg-surface h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant">
              <h2 className="text-title-lg font-semibold text-on-surface">{editId ? 'Edit Partner' : 'New Partner'}</h2>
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
                  placeholder="Partner organisation name" />
              </div>

              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Tier *</label>
                <select value={form.tier} onChange={e => field('tier', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary">
                  {TIERS.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Logo URL</label>
                <input value={form.logo_url || ''} onChange={e => field('logo_url', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="https://example.com/logo.png" />
                {form.logo_url && (
                  <div className="mt-2 w-20 h-20 rounded-xl bg-surface-container-high flex items-center justify-center overflow-hidden">
                    <img src={form.logo_url as string} alt="Preview" className="w-full h-full object-contain"
                      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Website</label>
                <input value={form.website || ''} onChange={e => field('website', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="https://partner.com" />
              </div>

              <div>
                <label className="block text-label-md font-semibold text-on-surface mb-1.5">Display Order</label>
                <input type="number" value={form.sort_order} onChange={e => field('sort_order', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  min={0} />
                <p className="text-label-sm text-on-surface-variant mt-1">Lower numbers appear first. Use the arrows on the list to reorder.</p>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={e => field('active', e.target.checked)}
                  className="w-5 h-5 rounded accent-primary" />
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
                {saving ? 'Saving…' : editId ? 'Save Changes' : 'Add Partner'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
