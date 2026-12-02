'use client'
import { useState, useEffect } from 'react'

interface Contact {
  id: number
  name: string
  email: string
  phone?: string
  message: string
  subject?: string
  created_at: string
  read: boolean
}

function fmtTime(d: string) {
  const diff = Date.now() - new Date(d).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

const TYPE_ICONS: Record<string, { icon: string; label: string; color: string }> = {
  corporate: { icon: 'corporate_fare', label: 'Corporate', color: 'text-primary' },
  aerobics: { icon: 'fitness_center', label: 'Aerobics', color: 'text-secondary' },
  marathon: { icon: 'directions_run', label: 'Marathon', color: 'text-tertiary' },
  default: { icon: 'mail', label: 'General', color: 'text-outline' },
}

function guessType(c: Contact) {
  const text = `${c.subject || ''} ${c.message}`.toLowerCase()
  if (text.includes('corporate') || text.includes('wellness') || text.includes('company')) return 'corporate'
  if (text.includes('aerobics') || text.includes('mania') || text.includes('fitness')) return 'aerobics'
  if (text.includes('marathon') || text.includes('race') || text.includes('run')) return 'marathon'
  return 'default'
}

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Contact | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read'>('all')

  const load = () =>
    fetch('/api/contacts').then(r => r.json()).then(d => {
      const arr = Array.isArray(d) ? d : []
      setContacts(arr)
      if (arr.length > 0 && !selected) setSelected(arr[0])
      setLoading(false)
    }).catch(() => setLoading(false))

  useEffect(() => { load() }, [])

  async function markAllRead() {
    await fetch('/api/contacts/mark-read', { method: 'POST' })
    load()
  }

  async function markRead(id: number) {
    await fetch(`/api/contacts/${id}/read`, { method: 'PATCH' })
    setContacts(cs => cs.map(c => c.id === id ? { ...c, read: true } : c))
  }

  const filtered = contacts.filter(c => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.message.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter === 'unread' && c.read) return false
    if (statusFilter === 'read' && !c.read) return false
    return true
  })

  const unreadCount = contacts.filter(c => !c.read).length

  return (
    <div className="px-6 lg:px-8 py-6 flex flex-col gap-6 max-w-[1440px]">
      {/* Breadcrumb + Header */}
      <div className="flex flex-col gap-1">
        <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Interactions & Logs</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-primary font-semibold">Enquiries Inbox</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
          <div className="flex flex-col max-w-2xl">
            <h1 className="text-headline-md font-semibold text-on-surface tracking-tight">Enquiries & Community Interactions Desk</h1>
            <p className="text-body-md text-on-surface-variant mt-1 leading-relaxed">
              Centralised communications funnel across Zambian athletic programmes, corporate wellness contracts, and community leads.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap self-start lg:self-center">
            <button className="flex items-center gap-1 h-10 px-4 rounded-full bg-surface-container-high text-on-surface text-label-lg hover:bg-surface-container-highest transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Export Inquiries (CSV)</span>
            </button>
            <button className="flex items-center gap-1 h-10 px-4 rounded-full bg-surface-container-high text-on-surface text-label-lg hover:bg-surface-container-highest transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              <span>Filter by Status</span>
            </button>
            <button onClick={markAllRead} className="flex items-center gap-1 h-10 px-4 rounded-full bg-primary-container text-on-primary text-label-lg hover:opacity-95 transition-opacity shadow-sm">
              <span className="material-symbols-outlined text-[18px]">done_all</span>
              <span>Mark All Read</span>
            </button>
          </div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button className="flex items-center gap-1 px-4 py-2 rounded-full bg-primary-container text-on-primary text-label-lg shadow-sm whitespace-nowrap">
          <span className="material-symbols-outlined text-[18px]">mark_email_unread</span>
          <span>Contact Enquiries</span>
          {unreadCount > 0 && <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-primary text-label-sm font-bold ml-1">{unreadCount} Unread</span>}
        </button>
        <button className="flex items-center gap-1 px-4 py-2 rounded-full bg-surface-container text-on-surface text-label-lg hover:bg-surface-container-high transition-colors whitespace-nowrap">
          <span className="material-symbols-outlined text-[18px]">handshake</span>
          <span>Partnership Proposals</span>
        </button>
        <button className="flex items-center gap-1 px-4 py-2 rounded-full bg-surface-container text-on-surface text-label-lg hover:bg-surface-container-high transition-colors whitespace-nowrap">
          <span className="material-symbols-outlined text-[18px]">corporate_fare</span>
          <span>Corporate Wellness Requests</span>
        </button>
        <button className="flex items-center gap-1 px-4 py-2 rounded-full bg-surface-container text-on-surface-variant text-label-lg hover:bg-surface-container-high transition-colors whitespace-nowrap">
          <span className="material-symbols-outlined text-[18px]">archive</span>
          <span>Archived</span>
        </button>
      </div>

      {/* Master / Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Inbox (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-surface-container-low shadow-sm">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-highest text-on-surface">
              <span className="material-symbols-outlined text-[18px] text-outline">search</span>
              <input
                className="w-full bg-transparent border-none outline-none text-body-sm text-on-surface placeholder:text-outline"
                placeholder="Search sender, company, keyword..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pt-1">
              <button onClick={() => setStatusFilter('all')} className={`px-3 py-1 rounded-lg text-label-sm font-semibold transition-colors ${statusFilter === 'all' ? 'bg-surface-container-high text-on-surface' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}>
                All ({contacts.length})
              </button>
              <button onClick={() => setStatusFilter('unread')} className={`px-3 py-1 rounded-lg text-label-sm font-semibold flex items-center gap-1 transition-colors ${statusFilter === 'unread' ? 'bg-secondary-container text-on-secondary-fixed' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Unread ({unreadCount})
              </button>
              <button onClick={() => setStatusFilter('read')} className={`px-3 py-1 rounded-lg text-label-sm transition-colors ${statusFilter === 'read' ? 'bg-surface-container-high text-on-surface' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}>
                Read
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {loading ? (
              <div className="p-8 text-center text-on-surface-variant text-body-sm">
                <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 rounded-xl bg-surface-container-low text-center text-on-surface-variant">
                <span className="material-symbols-outlined text-[36px] block mb-2">inbox</span>
                <p className="text-title-sm font-medium">No enquiries found</p>
              </div>
            ) : filtered.map(c => {
              const typeInfo = TYPE_ICONS[guessType(c)] || TYPE_ICONS.default
              const isSelected = selected?.id === c.id
              return (
                <article
                  key={c.id}
                  onClick={() => { setSelected(c); if (!c.read) markRead(c.id) }}
                  className={`p-4 rounded-xl flex flex-col gap-2 cursor-pointer relative overflow-hidden transition-all duration-200 shadow-sm ${isSelected ? 'bg-surface-container-high shadow-md' : 'bg-surface-container-low hover:bg-surface-container'}`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${!c.read ? 'bg-primary' : 'bg-outline-variant'}`} />
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <span className={`px-1.5 py-0.5 rounded text-label-sm font-bold uppercase tracking-wider ${!c.read ? 'bg-error-container text-on-error-container' : 'bg-surface-container text-outline'}`}>
                        {!c.read ? 'New' : 'Read'}
                      </span>
                      <span className="text-label-sm text-outline">{fmtTime(c.created_at)}</span>
                    </div>
                    <div className={`flex items-center gap-1 ${typeInfo.color}`}>
                      <span className="material-symbols-outlined text-[16px]">{typeInfo.icon}</span>
                      <span className="text-label-sm font-semibold">{typeInfo.label}</span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-title-md font-bold text-on-surface leading-snug">{c.name}</h2>
                    <p className="text-label-md text-on-surface-variant">{c.email}</p>
                  </div>
                  <p className="text-body-sm text-on-surface line-clamp-2">{c.message}</p>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px]">mail</span>
                      <span className="text-label-sm">Email</span>
                    </div>
                    <span className="text-label-sm text-outline">Unassigned</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Right: Detail (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {!selected ? (
            <div className="p-12 rounded-xl bg-surface-container-low shadow-sm flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-[48px] text-outline mb-3">inbox</span>
              <h3 className="text-title-lg font-semibold text-on-surface">Select an enquiry</h3>
              <p className="text-body-md text-on-surface-variant mt-1">Choose a message from the inbox to view the full details here.</p>
            </div>
          ) : (
            <>
              <section className="p-6 rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-headline-sm font-bold flex-shrink-0">
                      {selected.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-headline-sm font-bold text-on-surface leading-tight">{selected.name}</h2>
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface text-label-sm">Portal Submission</span>
                      </div>
                      {selected.subject && <p className="text-title-sm font-medium text-on-surface">{selected.subject}</p>}
                      <p className="text-label-md text-on-surface-variant">{selected.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1">
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-semibold text-center">
                      {TYPE_ICONS[guessType(selected)].label} Enquiry
                    </span>
                    <span className="text-label-sm text-outline">Via DSF Portal • {new Date(selected.created_at).toLocaleTimeString('en-ZM', { hour: '2-digit', minute: '2-digit' })} CAT</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-xl bg-surface-container">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-label-sm text-outline">Direct Email</span>
                    <a href={`mailto:${selected.email}`} className="text-body-sm text-primary hover:underline font-semibold flex items-center gap-1 truncate">
                      <span className="material-symbols-outlined text-[16px]">mail</span>
                      {selected.email}
                    </a>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-label-sm text-outline">Phone / WhatsApp</span>
                    {selected.phone ? (
                      <a href={`tel:${selected.phone}`} className="text-body-sm text-on-surface hover:text-primary font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-success">call</span>
                        {selected.phone}
                      </a>
                    ) : (
                      <span className="text-body-sm text-outline italic">Not provided</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-label-sm text-outline">Preferred Response</span>
                    <div className="flex items-center gap-1 text-body-sm text-on-surface font-medium">
                      <span className="material-symbols-outlined text-[16px] text-primary">schedule_send</span>
                      Email
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 bg-surface p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-label-sm uppercase tracking-wider text-outline font-semibold">Message Submission</span>
                    <span className="text-label-sm text-outline">{new Date(selected.created_at).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                  <div className="text-body-md text-on-surface leading-relaxed whitespace-pre-wrap">{selected.message}</div>
                </div>
              </section>

              <section className="p-6 rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-title-md font-bold text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-primary">forum</span>
                    <span>Internal Notes & Activity Log</span>
                  </h3>
                  <span className="text-label-sm text-outline">Only visible to Portal Administrators</span>
                </div>
                <div className="p-4 bg-surface-container rounded-xl text-center text-on-surface-variant text-body-sm">
                  <span className="material-symbols-outlined text-[24px] block mb-2 text-outline">notes</span>
                  No internal notes yet. Add a note to track your follow-up actions.
                </div>
                <textarea
                  rows={3}
                  className="w-full bg-surface-container-low px-4 py-3 rounded-xl text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Add an internal note..."
                />
                <div className="flex justify-end">
                  <button className="px-5 h-10 rounded-full bg-primary text-on-primary text-label-lg shadow-sm hover:opacity-90 transition-opacity">
                    Save Note
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
