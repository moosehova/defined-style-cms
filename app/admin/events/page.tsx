'use client'
import { useState, useEffect } from 'react'

type Event = {
  id: number; title: string; event_date: string; event_time: string;
  location: string; type: string; free_entry: boolean; status: string
}

const TYPES = ['aerobics','marathon','community','corporate','other']
const STATUSES = ['upcoming','past','cancelled']

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<Event | null>(null)
  const [form, setForm] = useState({
    title:'', description:'', event_date:'', event_time:'06:30',
    location:'', type:'aerobics', image_url:'', free_entry: true, status:'upcoming'
  })

  async function load() {
    const r = await fetch('/api/events')
    setEvents(await r.json())
  }
  useEffect(() => { load() }, [])

  function openNew() {
    setEditing(null)
    setForm({ title:'', description:'', event_date:'', event_time:'06:30', location:'', type:'aerobics', image_url:'', free_entry: true, status:'upcoming' })
    setModal(true)
  }
  function openEdit(e: Event) {
    setEditing(e)
    setForm({ title:e.title, description:'', event_date:e.event_date?.split('T')[0]||'', event_time:e.event_time||'06:30', location:e.location, type:e.type, image_url:'', free_entry:e.free_entry, status:e.status })
    setModal(true)
  }

  async function save() {
    const method = editing ? 'PUT' : 'POST'
    const url = editing ? `/api/events/${editing.id}` : '/api/events'
    await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    setModal(false); load()
  }

  async function del(id: number) {
    if (!confirm('Delete this event?')) return
    await fetch(`/api/events/${id}`, { method: 'DELETE' })
    load()
  }

  const statusColor = (s: string) => s==='upcoming'?'bg-green-100 text-green-700':s==='past'?'bg-gray-100 text-gray-600':'bg-red-100 text-red-600'

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Events</h1>
        <button onClick={openNew} className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">+ New Event</button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Event</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Entry</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {events.map(e => (
              <tr key={e.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-medium">{e.title}</div>
                  <div className="text-xs text-gray-500">{e.location}</div>
                </td>
                <td className="px-4 py-3 text-gray-600">{e.event_date ? new Date(e.event_date).toLocaleDateString() : '—'}</td>
                <td className="px-4 py-3 capitalize text-gray-600">{e.type}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(e.status)}`}>{e.status}</span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-600">{e.free_entry ? '🆓 Free' : '💰 Paid'}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button onClick={() => openEdit(e)} className="text-blue-600 hover:underline text-xs">Edit</button>
                  <button onClick={() => del(e.id)} className="text-red-500 hover:underline text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {events.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No events yet</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-bold mb-4">{editing ? 'Edit Event' : 'New Event'}</h2>
            <div className="space-y-3">
              <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Event title" value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} />
              <textarea className="w-full border rounded-lg px-3 py-2 text-sm h-20 resize-none" placeholder="Description" value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Date</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2 text-sm" value={form.event_date} onChange={e => setForm(f=>({...f,event_date:e.target.value}))} />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Time</label>
                  <input type="time" className="w-full border rounded-lg px-3 py-2 text-sm" value={form.event_time} onChange={e => setForm(f=>({...f,event_time:e.target.value}))} />
                </div>
              </div>
              <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Location / Venue" value={form.location} onChange={e => setForm(f=>({...f,location:e.target.value}))} />
              <div className="grid grid-cols-2 gap-3">
                <select className="w-full border rounded-lg px-3 py-2 text-sm" value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))}>
                  {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <select className="w-full border rounded-lg px-3 py-2 text-sm" value={form.status} onChange={e => setForm(f=>({...f,status:e.target.value}))}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Image URL (optional)" value={form.image_url} onChange={e => setForm(f=>({...f,image_url:e.target.value}))} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.free_entry} onChange={e => setForm(f=>({...f,free_entry:e.target.checked}))} />
                Free entry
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
