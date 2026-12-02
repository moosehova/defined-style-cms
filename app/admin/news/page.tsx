'use client'
import { useState, useEffect } from 'react'

type NewsItem = {
  id: number; title: string; excerpt: string; category: string;
  published: boolean; published_at: string | null; created_at: string
}

const CATEGORIES = ['organization','aerobics-mania','events','community','corporate','announcement']

export default function NewsPage() {
  const [items, setItems] = useState<NewsItem[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<NewsItem | null>(null)
  const [form, setForm] = useState({ title:'', excerpt:'', content:'', category:'organization', image_url:'', published: false })

  async function load() {
    const r = await fetch('/api/news')
    setItems(await r.json())
  }
  useEffect(() => { load() }, [])

  function openNew() { setEditing(null); setForm({ title:'', excerpt:'', content:'', category:'organization', image_url:'', published: false }); setModal(true) }
  function openEdit(n: NewsItem) { setEditing(n); setForm({ title:n.title, excerpt:n.excerpt||'', content:'', category:n.category, image_url:'', published:n.published }); setModal(true) }

  async function save() {
    const method = editing ? 'PUT' : 'POST'
    const url = editing ? `/api/news/${editing.id}` : '/api/news'
    await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    setModal(false); load()
  }

  async function del(id: number) {
    if (!confirm('Delete this news item?')) return
    await fetch(`/api/news/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">News & Media</h1>
        <button onClick={openNew} className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">+ New Article</button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Title</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map(n => (
              <tr key={n.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{n.title}</td>
                <td className="px-4 py-3 capitalize text-gray-600">{n.category}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${n.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    {n.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{new Date(n.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button onClick={() => openEdit(n)} className="text-blue-600 hover:underline text-xs">Edit</button>
                  <button onClick={() => del(n.id)} className="text-red-500 hover:underline text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">No articles yet</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
            <h2 className="text-lg font-bold mb-4">{editing ? 'Edit Article' : 'New Article'}</h2>
            <div className="space-y-3">
              <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Title" value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} />
              <textarea className="w-full border rounded-lg px-3 py-2 text-sm h-20 resize-none" placeholder="Excerpt / summary" value={form.excerpt} onChange={e => setForm(f=>({...f,excerpt:e.target.value}))} />
              <textarea className="w-full border rounded-lg px-3 py-2 text-sm h-32 resize-none" placeholder="Full content" value={form.content} onChange={e => setForm(f=>({...f,content:e.target.value}))} />
              <select className="w-full border rounded-lg px-3 py-2 text-sm" value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Image URL (optional)" value={form.image_url} onChange={e => setForm(f=>({...f,image_url:e.target.value}))} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.published} onChange={e => setForm(f=>({...f,published:e.target.checked}))} />
                Publish immediately
              </label>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={save} className="flex-1 bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800">Save</button>
              <button onClick={() => setModal(false)} className="flex-1 border py-2 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
