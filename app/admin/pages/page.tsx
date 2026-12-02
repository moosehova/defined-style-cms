'use client'
import { useState, useEffect } from 'react'

interface PageSetting {
  id: number
  slug: string
  title: string
  visible: boolean
  meta_description: string | null
  updated_at: string
}

export default function PagesPage() {
  const [pages, setPages] = useState<PageSetting[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    fetch('/api/page-settings')
      .then(r => r.json())
      .then(d => { setPages(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const toggle = (id: number) =>
    setPages(ps => ps.map(p => p.id === id ? { ...p, visible: !p.visible } : p))

  const updateMeta = (id: number, val: string) =>
    setPages(ps => ps.map(p => p.id === id ? { ...p, meta_description: val } : p))

  const handleSave = async () => {
    setSaving(true); setError(''); setSaved(false)
    const res = await fetch('/api/page-settings', {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pages.map(p => ({ slug: p.slug, visible: p.visible, meta_description: p.meta_description || '' }))),
    })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const liveCount = pages.filter(p => p.visible).length

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-display-sm font-display-sm text-on-surface">Website Page Manager</h1>
          <p className="text-body-md text-on-surface-variant mt-1">Control page visibility and meta descriptions for the public website.</p>
        </div>
        <button onClick={handleSave} disabled={saving || loading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 disabled:opacity-60 transition-colors shrink-0">
          <span className="material-symbols-outlined text-[20px]">{saving ? 'progress_activity' : 'cloud_upload'}</span>
          {saving ? 'Saving…' : 'Publish Changes'}
        </button>
      </div>

      {saved && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-primary-fixed text-primary flex items-center gap-2 text-body-sm font-medium">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          Page settings saved successfully.
        </div>
      )}
      {error && <p className="mb-4 text-error text-body-sm bg-error-container rounded-xl px-4 py-3">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface-container rounded-2xl p-4">
          <p className="text-display-sm font-bold text-on-surface">{pages.length}</p>
          <p className="text-body-sm text-on-surface-variant">Total Pages</p>
        </div>
        <div className="bg-surface-container rounded-2xl p-4">
          <p className="text-display-sm font-bold text-on-surface">{liveCount}</p>
          <p className="text-body-sm text-on-surface-variant">Live / Visible</p>
        </div>
        <div className="bg-surface-container rounded-2xl p-4">
          <p className="text-display-sm font-bold text-on-surface">{pages.length - liveCount}</p>
          <p className="text-body-sm text-on-surface-variant">Hidden</p>
        </div>
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto] gap-0 divide-y divide-outline-variant/40">
            <div className="contents font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              <div className="px-5 py-3">Page</div>
              <div className="px-5 py-3 text-center">Visible</div>
              <div className="px-5 py-3"></div>
            </div>
            {pages.map(p => (
              <div key={p.id} className="contents group">
                <div className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${p.visible ? 'bg-success' : 'bg-outline'}`} />
                    <div>
                      <p className="text-title-sm font-semibold text-on-surface">{p.title}</p>
                      <p className="text-label-sm text-on-surface-variant font-mono">{p.slug}</p>
                    </div>
                  </div>
                  <input
                    value={p.meta_description || ''}
                    onChange={e => updateMeta(p.id, e.target.value)}
                    className="mt-2 w-full px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Meta description (for SEO)"
                  />
                </div>
                <div className="px-5 py-4 flex items-start pt-5 justify-center">
                  <button
                    onClick={() => toggle(p.id)}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${p.visible ? 'bg-primary' : 'bg-outline-variant'}`}
                    role="switch" aria-checked={p.visible}>
                    <span className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${p.visible ? 'translate-x-5.5' : 'translate-x-0.5'}`} style={{ transform: p.visible ? 'translateX(22px)' : 'translateX(2px)' }} />
                  </button>
                </div>
                <div className="px-4 py-4 flex items-start pt-5">
                  <a href={`https://definedstylefitness.com${p.slug}`} target="_blank" rel="noreferrer"
                    className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors" title="Preview page">
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-body-sm text-on-surface-variant">
        Note: Toggling visibility affects how pages appear in navigation and search. Click <strong>Publish Changes</strong> to save.
      </p>
    </div>
  )
}
