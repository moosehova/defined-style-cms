'use client'
import { useState, useEffect } from 'react'

type Submission = {
  id: number; name: string; email: string | null; phone: string | null;
  subject: string | null; message: string; read: boolean; created_at: string
}

export default function ContactsPage() {
  const [items, setItems] = useState<Submission[]>([])
  const [selected, setSelected] = useState<Submission | null>(null)

  async function load() {
    const r = await fetch('/api/contact')
    setItems(await r.json())
  }
  useEffect(() => { load() }, [])

  function open(s: Submission) { setSelected(s) }

  return (
    <div className="flex gap-6 h-full">
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Contact Submissions</h1>
          <span className="text-sm text-gray-500">{items.filter(i=>!i.read).length} unread</span>
        </div>
        <div className="bg-white rounded-xl border overflow-hidden">
          {items.map(s => (
            <button key={s.id} onClick={() => open(s)}
              className={`w-full text-left px-4 py-4 border-b last:border-0 hover:bg-gray-50 transition ${selected?.id===s.id?'bg-blue-50':''}`}>
              <div className="flex justify-between items-start">
                <div>
                  <span className={`font-medium text-sm ${!s.read?'text-blue-700':''}`}>{s.name}</span>
                  {!s.read && <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full inline-block"></span>}
                  <div className="text-xs text-gray-500 mt-0.5">{s.subject || '(no subject)'}</div>
                </div>
                <span className="text-xs text-gray-400">{new Date(s.created_at).toLocaleDateString()}</span>
              </div>
              <div className="text-xs text-gray-600 mt-1 line-clamp-1">{s.message}</div>
            </button>
          ))}
          {items.length === 0 && <div className="px-4 py-8 text-center text-gray-400 text-sm">No submissions yet</div>}
        </div>
      </div>

      {selected && (
        <div className="w-96 bg-white rounded-xl border p-5 h-fit">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="font-bold">{selected.name}</div>
              {selected.email && <div className="text-sm text-blue-600">{selected.email}</div>}
              {selected.phone && <div className="text-sm text-gray-600">{selected.phone}</div>}
            </div>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
          {selected.subject && <div className="font-medium text-sm mb-2">{selected.subject}</div>}
          <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{selected.message}</div>
          <div className="text-xs text-gray-400 mt-4">{new Date(selected.created_at).toLocaleString()}</div>
          {selected.email && (
            <a href={`mailto:${selected.email}?subject=Re: ${selected.subject||'Your message'}`}
              className="mt-4 block w-full text-center bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
              Reply via Email
            </a>
          )}
        </div>
      )}
    </div>
  )
}
