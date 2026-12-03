'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface Article {
  id: number
  title: string
  excerpt: string | null
  content: string | null
  category: string
  image_url: string | null
  published: boolean
  published_at: string | null
  created_at: string
}

const CATEGORIES = ['organization', 'aerobics-mania', 'corporate-wellness', 'events', 'community']

const EMPTY: Omit<Article, 'id' | 'published_at' | 'created_at'> = {
  title: '', excerpt: '', content: '', category: 'organization', image_url: '', published: false,
}

function fmtDate(d: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm] = useState({ ...EMPTY })
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all')

  const load = () => {
    setLoading(true)
    fetch('/api/news').then(r => r.json()).then(d => { setArticles(Array.isArray(d) ? d : []); setLoading(false) }).catch(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setForm({ ...EMPTY }); setEditId(null); setError(''); setDrawerOpen(true) }
  const openEdit = (a: Article) => {
    setForm({ title: a.title, excerpt: a.excerpt || '', content: a.content || '', category: a.category, image_url: a.image_url || '', published: a.published })
    setEditId(a.id); setError(''); setDrawerOpen(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this article? This cannot be undone.')) return
    await fetch(`/api/news/${id}`, { method: 'DELETE' })
    load()
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.title) { setError('Title is required.'); return }
    setSaving(true); setError('')
    const url = editId ? `/api/news/${editId}` : '/api/news'
    const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setDrawerOpen(false); load()
  }

  const displayed = articles.filter(a => filter === 'all' ? true : filter === 'published' ? a.published : !a.published)

  return (
    <div className="flex flex-col w-full pb-6">
      <div className="flex flex-col gap-space-sm mb-space-lg">
        <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
          <span className="text-on-surface font-semibold">News &amp; Media</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">News &amp; Media Manager</h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">Manage news articles, press releases and media updates for Defined Style Zambia.</p>
          </div>
          <button onClick={openCreate} className="flex items-center gap-space-xs h-10 px-space-lg rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-medium shrink-0">
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>+ Add Article</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-xl">
        {[
          { label: 'Total Articles', value: articles.length, icon: 'article' },
          { label: 'Published', value: articles.filter(a => a.published).length, icon: 'check_circle' },
          { label: 'Drafts', value: articles.filter(a => !a.published).length, icon: 'draft' },
          { label: 'Categories', value: new Set(articles.map(a => a.category)).size, icon: 'label' },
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

      <div className="flex items-center gap-space-xs p-1 rounded-xl bg-surface-container mb-space-md max-w-full overflow-x-auto">
        {(['all', 'published', 'draft'] as const).map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-space-md py-space-xs rounded-lg font-label-md text-label-md whitespace-nowrap transition-colors ${filter === t ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
            {t === 'all' ? `All (${articles.length})` : t === 'published' ? `Published (${articles.filter(a => a.published).length})` : `Drafts (${articles.filter(a => !a.published).length})`}
          </button>
        ))}
      </div>

      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg">
        {loading ? (
          <div className="flex items-center justify-center py-space-xl text-on-surface-variant font-body-md text-body-md gap-space-sm">
            <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
            Loading articles…
          </div>
        ) : displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-space-xl px-space-md rounded-xl bg-surface-container-low">
            <span className="material-symbols-outlined text-[64px] text-outline mb-space-md">article</span>
            <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">No articles yet</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-space-xs">Create your first news article to get started.</p>
            <button onClick={openCreate} className="mt-space-lg flex items-center gap-space-xs h-11 px-space-xl rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md font-semibold">
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              Write First Article
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-space-md">
            {displayed.map(a => (
              <div key={a.id} className="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md p-space-md rounded-xl bg-surface-container hover:bg-surface-container-low transition-colors">
                <div className="flex items-start gap-space-md min-w-0">
                  {a.image_url ? (
                    <img src={a.image_url} alt={a.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-secondary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary text-[28px]">article</span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-space-xs mb-0.5">
                      <h3 className="font-title-md font-semibold text-on-surface leading-tight">{a.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${a.published ? 'bg-primary-fixed text-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                        {a.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-space-md gap-y-0.5 text-sm text-on-surface-variant">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">label</span>{a.category}</span>
                      {a.published_at && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span>{fmtDate(a.published_at)}</span>}
                    </div>
                    {a.excerpt && <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">{a.excerpt}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-space-xs shrink-0 flex-wrap">
                  {!a.published && (
                    <button onClick={async () => { await fetch(`/api/news/${a.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ published: true }) }); load() }}
                      className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-primary text-on-primary hover:bg-primary/90 transition-colors font-label-sm text-label-sm font-semibold">
                      <span className="material-symbols-outlined text-[16px]">publish</span>Fast Publish
                    </button>
                  )}
                  {a.published && (
                    <button onClick={async () => { await fetch(`/api/news/${a.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ published: false }) }); load() }}
                      className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest transition-colors font-label-sm text-label-sm font-medium">
                      <span className="material-symbols-outlined text-[16px]">draft</span>Instant Draft
                    </button>
                  )}
                  <button onClick={() => openEdit(a)} className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-secondary-container text-on-surface hover:bg-surface-container-high transition-colors font-label-sm text-label-sm font-medium">
                    <span className="material-symbols-outlined text-[16px]">edit</span>Edit
                  </button>
                  <button onClick={() => handleDelete(a.id)} className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-error-container text-on-error-container hover:bg-error hover:text-on-error transition-colors font-label-sm text-label-sm font-medium">
                    <span className="material-symbols-outlined text-[16px]">delete</span>Delete
                  </button>
                </div>
              </div>
            ))}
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
                    <span className="material-symbols-outlined text-[20px]">article</span>
                  </div>
                  <div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">{editId ? 'Edit Article' : 'New Article'}</h3>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Fill in the article details below</span>
                  </div>
                </div>
                <button onClick={() => setDrawerOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-space-lg overflow-y-auto flex-1 flex flex-col gap-space-lg">
                {error && <div className="p-space-md rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm">{error}</div>}

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Article Title <span className="text-error">*</span></label>
                  <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. Defined Style Launches Nationwide Fitness Drive" />
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Category</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>)}
                  </select>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Excerpt / Summary</label>
                  <textarea value={form.excerpt || ''} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={3} className="w-full p-space-md rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="A short summary shown in news card previews (1–2 sentences)" />
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md font-semibold text-on-surface">Full Article Content</label>
                  <textarea value={form.content || ''} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={8} className="w-full p-space-md rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="Write the full article content here…" />
                </div>

                <ImageUpload
                  label="Featured Image"
                  value={form.image_url || ''}
                  onChange={url => setForm(f => ({ ...f, image_url: url }))}
                />

                <div className="flex items-center gap-space-md p-space-md rounded-xl bg-surface-container">
                  <label className="flex items-center gap-space-sm cursor-pointer flex-1">
                    <input type="checkbox" checked={form.published} onChange={e => setForm(f => ({ ...f, published: e.target.checked }))} className="w-5 h-5 rounded accent-primary" />
                    <div>
                      <span className="font-label-md text-label-md font-semibold text-on-surface block">Publish immediately</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Makes the article visible on the public website</span>
                    </div>
                  </label>
                </div>
              </form>

              <div className="p-space-lg bg-surface-container-low flex items-center justify-end gap-space-sm shrink-0 border-t border-surface-container-highest">
                <button type="button" onClick={() => setDrawerOpen(false)} className="h-10 px-space-lg rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-medium">Cancel</button>
                <button onClick={handleSubmit} disabled={saving} className="h-10 px-space-xl rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-semibold flex items-center gap-space-xs disabled:opacity-60">
                  <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
                  {saving ? 'Saving…' : editId ? 'Save Changes' : 'Create Article'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
