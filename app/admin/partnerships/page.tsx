'use client'
import { useState, useEffect } from 'react'

interface Partnership {
  id: number
  name: string
  email: string
  phone?: string
  organization?: string
  message: string
  created_at: string
  read: boolean
  status?: string
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

const STATUS_TABS = ['All', 'New', 'Under Review', 'In Discussion', 'Partnered', 'Archived']

export default function PartnershipsPage() {
  const [items, setItems] = useState<Partnership[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Partnership | null>(null)
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')

  const load = () =>
    fetch('/api/partnerships').then(r => r.json()).then(d => {
      const arr = Array.isArray(d) ? d : []
      setItems(arr)
      if (arr.length > 0 && !selected) setSelected(arr[0])
      setLoading(false)
    }).catch(() => setLoading(false))

  useEffect(() => { load() }, [])

  async function markRead(id: number) {
    await fetch(`/api/partnerships/${id}/read`, { method: 'PATCH' })
    setItems(cs => cs.map(c => c.id === id ? { ...c, read: true } : c))
  }

  const filtered = items.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !(p.organization || '').toLowerCase().includes(search.toLowerCase())) return false
    if (activeTab !== 'All') {
      const statusMap: Record<string, string> = { 'New': 'new', 'Under Review': 'review', 'In Discussion': 'discussion', 'Partnered': 'partnered', 'Archived': 'archived' }
      if ((p.status || 'new') !== statusMap[activeTab]) return false
    }
    return true
  })

  const countsByTab = STATUS_TABS.reduce((acc, tab) => {
    if (tab === 'All') { acc[tab] = items.length; return acc }
    const statusMap: Record<string, string> = { 'New': 'new', 'Under Review': 'review', 'In Discussion': 'discussion', 'Partnered': 'partnered', 'Archived': 'archived' }
    acc[tab] = items.filter(p => (p.status || 'new') === statusMap[tab]).length
    return acc
  }, {} as Record<string, number>)

  const corporate = items.filter(p => {
    const t = `${p.organization || ''} ${p.message}`.toLowerCase()
    return t.includes('corporate') || t.includes('company') || t.includes('business')
  }).length

  const community = items.filter(p => {
    const t = `${p.organization || ''} ${p.message}`.toLowerCase()
    return t.includes('community') || t.includes('school') || t.includes('ngo') || t.includes('church')
  }).length

  return (
    <div className="px-6 lg:px-8 py-6 flex flex-col gap-6 max-w-[1440px]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Live Inbound Gateway
            </span>
            <span className="text-label-sm text-outline">Lusaka HQ Hub</span>
          </div>
          <h1 className="text-headline-md font-semibold text-on-surface tracking-tight">Partnership Enquiries Desk</h1>
          <p className="text-body-md text-on-surface-variant">
            Manage inbound partnership proposals from corporate bodies, community groups, and sports institutions. Build genuine long-term relationships without commercial sponsorship tiers.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-label-lg transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px] text-outline">tune</span>
            <span>Filter by Category</span>
          </button>
          <button className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-primary hover:bg-primary-container text-on-primary text-label-lg transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Export Inquiries (CSV)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Open Proposals', value: loading ? '…' : String(items.length), note: 'Clean partnership queue', dotColor: 'bg-success', noteIcon: null, icon: 'inbox', iconBg: 'bg-surface-container-highest text-primary', orbColor: 'bg-primary/5' },
          { label: 'Corporate Inquiries', value: loading ? '…' : String(corporate), note: 'B2B & workplace health', dotColor: null, noteIcon: 'apartment', icon: 'corporate_fare', iconBg: 'bg-secondary-fixed text-on-secondary-fixed', orbColor: 'bg-secondary-fixed/30' },
          { label: 'Community Collabs', value: loading ? '…' : String(community), note: 'Grassroots initiatives', dotColor: null, noteIcon: 'groups', icon: 'diversity_3', iconBg: 'bg-tertiary-fixed text-on-tertiary-fixed', orbColor: 'bg-tertiary-fixed/30' },
          { label: 'Assigned to Team', value: '0', note: 'Pending triage', dotColor: null, noteIcon: 'hourglass_empty', icon: 'assignment_ind', iconBg: 'bg-primary-fixed text-primary', orbColor: 'bg-primary-fixed/30' },
        ].map((card, i) => (
          <div key={i} className="relative overflow-hidden rounded-xl bg-surface-container-low p-4 shadow-sm hover:-translate-y-0.5 transition-transform duration-200">
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <span className="text-label-md text-outline uppercase tracking-wider">{card.label}</span>
                <span className="text-display-sm font-bold text-on-surface mt-2">{card.value}</span>
              </div>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.iconBg}`}>
                <span className="material-symbols-outlined text-[22px]">{card.icon}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-body-sm text-outline">
              {card.dotColor ? (
                <span className={`w-2 h-2 rounded-full ${card.dotColor}`} />
              ) : (
                <span className="material-symbols-outlined text-[14px]">{card.noteIcon}</span>
              )}
              <span>{card.note}</span>
            </div>
            <div className={`absolute -bottom-6 -right-6 w-20 h-20 rounded-full pointer-events-none ${card.orbColor}`} />
          </div>
        ))}
      </div>

      {/* Master / Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: List (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl bg-surface-container-low p-4 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {STATUS_TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-label-md whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-secondary-container text-on-surface font-semibold' : 'text-on-surface-variant hover:bg-surface-container'}`}
                >
                  {tab} ({countsByTab[tab] ?? 0})
                </button>
              ))}
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
              <input
                className="w-full bg-surface pl-11 pr-4 py-2.5 rounded-lg text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-inner"
                placeholder="Search by organization, contact person, or interest area..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 rounded-xl bg-surface-container-low text-center text-on-surface-variant">
              <span className="material-symbols-outlined animate-spin text-[28px]">progress_activity</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="relative rounded-2xl bg-surface-container-low p-10 shadow-sm text-center flex flex-col items-center justify-center overflow-hidden min-h-[460px]">
              <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
              <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-tl from-secondary-fixed/20 via-transparent to-transparent pointer-events-none" />
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center text-primary shadow-sm mx-auto">
                  <span className="material-symbols-outlined text-[40px]">handshake</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-surface-container-low flex items-center justify-center">
                  <span className="material-symbols-outlined text-success text-[18px]">verified</span>
                </div>
              </div>
              <h3 className="text-title-lg font-semibold text-on-surface max-w-md">No Partnership Enquiries in Queue</h3>
              <p className="text-body-md text-on-surface-variant max-w-lg mt-2">
                New collaboration proposals submitted via the public Partners & Sponsors page will stream directly into this desk for administrative review.
              </p>
              <div className="mt-6 p-4 rounded-xl bg-surface-container max-w-md text-left flex items-start gap-3 shadow-sm">
                <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-title-sm font-medium text-on-surface">Automatic Intake Capture</span>
                  <p className="text-body-sm text-on-surface-variant">
                    Submissions capture organization name, contact details, partnership category, and proposed collaboration scope.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map(p => (
                <article
                  key={p.id}
                  onClick={() => { setSelected(p); if (!p.read) markRead(p.id) }}
                  className={`p-4 rounded-xl flex flex-col gap-2 cursor-pointer transition-all shadow-sm ${selected?.id === p.id ? 'bg-surface-container-high shadow-md' : 'bg-surface-container-low hover:bg-surface-container'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-label-sm font-bold uppercase ${!p.read ? 'bg-error-container text-on-error-container' : 'bg-surface-container text-outline'}`}>
                      {!p.read ? 'New' : (p.status || 'review')}
                    </span>
                    <span className="text-label-sm text-outline">{fmtDate(p.created_at)}</span>
                  </div>
                  <h3 className="text-title-md font-bold text-on-surface">{p.organization || p.name}</h3>
                  <p className="text-body-sm text-on-surface-variant">{p.name} • {p.email}</p>
                  <p className="text-body-sm text-on-surface line-clamp-2">{p.message}</p>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right: Inspector (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl bg-surface-container-low p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-outline text-[20px]">assignment</span>
                <span className="text-label-md text-outline uppercase tracking-wider">Console Inspector</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-label-sm ${selected ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-outline'}`}>
                {selected ? 'Active' : 'Standby Mode'}
              </span>
            </div>

            {!selected ? (
              <div className="mt-4 p-4 rounded-xl bg-surface-container text-left flex flex-col gap-1 shadow-sm">
                <h2 className="text-title-md font-semibold text-on-surface">Proposal Details & Officer Disposition</h2>
                <p className="text-body-sm text-on-surface-variant">
                  Select an inquiry from the queue to view full submission text, assign a team member, write internal administrator notes, and respond via official email or WhatsApp.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4 mt-2">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-title-md font-bold flex-shrink-0">
                    {(selected.organization || selected.name).slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-title-md font-bold text-on-surface">{selected.organization || selected.name}</h2>
                    <p className="text-body-sm text-on-surface-variant">{selected.name} • {selected.email}</p>
                    {selected.phone && <p className="text-body-sm text-on-surface-variant">{selected.phone}</p>}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-label-md text-on-surface-variant font-medium">Organization Classification</label>
                  <div className="relative">
                    <select className="w-full bg-surface-container-low px-4 py-2.5 rounded-xl text-body-sm text-on-surface appearance-none focus:outline-none focus:ring-2 focus:ring-primary">
                      <option>Corporate Wellness Initiative</option>
                      <option>Community Group / Grassroots</option>
                      <option>Event Supporter / Aerobics Mania</option>
                      <option>Sports Institution / Academy</option>
                      <option>Media & Public Relations Supporter</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">arrow_drop_down</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-label-md text-on-surface-variant font-medium">Status</label>
                  <div className="relative">
                    <select className="w-full bg-surface-container-low px-4 py-2.5 rounded-xl text-body-sm text-on-surface appearance-none focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="new">New</option>
                      <option value="review">Under Review</option>
                      <option value="discussion">In Discussion</option>
                      <option value="partnered">Partnered</option>
                      <option value="archived">Archived</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">arrow_drop_down</span>
                  </div>
                </div>

                <div className="bg-surface p-4 rounded-xl">
                  <p className="text-label-sm uppercase tracking-wider text-outline font-semibold mb-2">Proposal Message</p>
                  <p className="text-body-sm text-on-surface leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-label-md text-on-surface-variant font-medium">Internal Note</label>
                  <textarea rows={3} className="w-full bg-surface-container-low px-4 py-3 rounded-xl text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Add a note..." />
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 h-10 rounded-full bg-primary-container text-on-primary text-label-lg shadow-sm hover:opacity-90 transition-opacity">
                    Save Changes
                  </button>
                  <button className="h-10 px-4 rounded-full bg-surface-container text-on-surface text-label-lg hover:bg-surface-container-high transition-colors">
                    Reply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
