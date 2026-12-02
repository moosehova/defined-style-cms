'use client'
import { useState, useEffect } from 'react'

interface Registration {
  id: number
  event_id: number | null
  event_title: string | null
  event_name: string | null
  name: string
  email: string
  phone: string | null
  participants: number
  notes: string | null
  read: boolean
  created_at: string
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function RegistrationsPage() {
  const [items, setItems] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all')
  const [expanded, setExpanded] = useState<number | null>(null)

  const load = () => {
    setLoading(true)
    fetch('/api/registrations').then(r => r.json()).then(d => { setItems(Array.isArray(d) ? d : []); setLoading(false) }).catch(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const markRead = async (id: number, read: boolean) => {
    await fetch(`/api/registrations/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ read }) })
    setItems(prev => prev.map(i => i.id === id ? { ...i, read } : i))
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this registration? This cannot be undone.')) return
    await fetch(`/api/registrations/${id}`, { method: 'DELETE' })
    setItems(prev => prev.filter(i => i.id !== id))
    if (expanded === id) setExpanded(null)
  }

  const toggle = (id: number, isRead: boolean) => {
    setExpanded(prev => prev === id ? null : id)
    if (!isRead) markRead(id, true)
  }

  const displayed = items.filter(i => filter === 'all' ? true : filter === 'unread' ? !i.read : i.read)
  const unreadCount = items.filter(i => !i.read).length
  const totalParticipants = items.reduce((acc, i) => acc + (i.participants || 1), 0)

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-display-sm font-display-sm text-on-surface">Event Registrations</h1>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-label-sm font-bold">{unreadCount}</span>
          )}
        </div>
        <p className="text-body-md text-on-surface-variant">People who registered for Aerobics Mania and other events.</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-surface-container rounded-2xl p-4">
          <p className="text-display-sm font-bold text-on-surface">{items.length}</p>
          <p className="text-body-sm text-on-surface-variant">Registrations</p>
        </div>
        <div className="bg-surface-container rounded-2xl p-4">
          <p className="text-display-sm font-bold text-on-surface">{totalParticipants}</p>
          <p className="text-body-sm text-on-surface-variant">Total Participants</p>
        </div>
        <div className="bg-surface-container rounded-2xl p-4">
          <p className="text-display-sm font-bold text-primary">{unreadCount}</p>
          <p className="text-body-sm text-on-surface-variant">New</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-1 rounded-xl bg-surface-container mb-5 max-w-full overflow-x-auto">
        {(['all', 'unread', 'read'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-label-md whitespace-nowrap transition-colors ${filter === f ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
            {f === 'all' ? `All (${items.length})` : f === 'unread' ? `New (${unreadCount})` : `Reviewed (${items.filter(i => i.read).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">how_to_reg</span>
          <p className="text-body-lg">No registrations yet.</p>
          <p className="text-body-sm mt-2">Registrations submitted from the website will appear here.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {displayed.map(item => (
            <div key={item.id} className={`rounded-2xl overflow-hidden transition-all ${item.read ? 'bg-surface-container opacity-80' : 'bg-surface-container-lowest shadow-sm border border-primary/10'}`}>
              <button
                onClick={() => toggle(item.id, item.read)}
                className="w-full flex items-start gap-4 px-5 py-4 text-left hover:bg-surface-container/50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${item.read ? 'bg-outline-variant' : 'bg-primary'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-title-sm font-semibold text-on-surface">{item.name}</span>
                    {item.participants > 1 && (
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">{item.participants} people</span>
                    )}
                    {!item.read && <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-label-sm font-medium">New</span>}
                  </div>
                  <p className="text-label-sm text-on-surface-variant">{item.email}{item.phone ? ` · ${item.phone}` : ''}</p>
                  {(item.event_name || item.event_title) && (
                    <p className="text-body-sm text-primary mt-0.5 font-medium truncate flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">event</span>
                      {item.event_name || item.event_title}
                    </p>
                  )}
                </div>
                <span className="text-label-sm text-on-surface-variant shrink-0">{fmtDate(item.created_at)}</span>
              </button>

              {expanded === item.id && (
                <div className="px-5 pb-5 border-t border-outline-variant/30 pt-4">
                  {item.notes && (
                    <div className="bg-surface-container rounded-xl px-4 py-3 mb-4">
                      <p className="text-label-sm font-semibold text-on-surface-variant mb-1">Notes</p>
                      <p className="text-body-md text-on-surface whitespace-pre-wrap">{item.notes}</p>
                    </div>
                  )}
                  <div className="flex items-center gap-3 flex-wrap">
                    <a href={`mailto:${item.email}`}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-on-primary text-label-md font-medium hover:bg-primary/90 transition-colors">
                      <span className="material-symbols-outlined text-[18px]">reply</span>Reply
                    </a>
                    <button onClick={() => markRead(item.id, !item.read)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-outline text-on-surface text-label-md font-medium hover:bg-surface-container transition-colors">
                      <span className="material-symbols-outlined text-[18px]">{item.read ? 'mark_email_unread' : 'mark_email_read'}</span>
                      {item.read ? 'Mark new' : 'Mark reviewed'}
                    </button>
                    <button onClick={() => handleDelete(item.id)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-error hover:bg-error-container text-label-md font-medium transition-colors">
                      <span className="material-symbols-outlined text-[18px]">delete</span>Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
