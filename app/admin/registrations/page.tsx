'use client'
import { useState, useEffect } from 'react'

interface Registration {
  id: number
  name: string
  email: string
  phone?: string
  event_id?: number
  event_name?: string
  status?: string
  created_at: string
  read: boolean
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

function statusBadge(status?: string) {
  switch (status) {
    case 'waitlist': return 'bg-secondary-container text-on-secondary-fixed'
    case 'cancelled': return 'bg-error-container text-on-error-container'
    default: return 'bg-surface-container text-success'
  }
}

export default function RegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    fetch('/api/registrations').then(r => r.json()).then(d => {
      setRegistrations(Array.isArray(d) ? d : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const filtered = registrations.filter(r => {
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !(r.email || '').toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter !== 'all' && r.status !== statusFilter) return false
    return true
  })

  const confirmed = registrations.filter(r => r.status === 'confirmed' || !r.status).length
  const waitlisted = registrations.filter(r => r.status === 'waitlist').length
  const cancelled = registrations.filter(r => r.status === 'cancelled').length

  return (
    <div className="px-6 lg:px-8 py-6 flex flex-col gap-6 max-w-[1440px]">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Interactions & Logs</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-primary font-semibold">Event Registrations</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-1">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-outline text-label-sm uppercase tracking-wider">
              <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Community Operations & Check-Ins</span>
              <span>•</span>
              <span className="text-primary font-semibold">Lusaka Hub</span>
            </div>
            <h1 className="text-headline-lg font-bold text-on-surface tracking-tight">Event Registrations</h1>
            <p className="text-body-md text-on-surface-variant max-w-2xl">
              Monitor participant registrations across free Aerobics Mania community sessions, road races, and fitness walks. Export participant data for on-the-ground check-ins.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap self-start lg:self-auto">
            <button className="h-10 px-4 bg-surface-container-low hover:bg-surface-container text-on-surface text-label-lg rounded-full flex items-center gap-2 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px] text-primary">event</span>
              <span>All Scheduled Events ({registrations.length})</span>
              <span className="material-symbols-outlined text-[18px] text-outline">expand_more</span>
            </button>
            <button className="h-10 px-4 bg-surface-container-low hover:bg-surface-container text-on-surface text-label-lg rounded-full flex items-center gap-2 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px] text-secondary">tune</span>
              <span>Filter Status</span>
              <span className="material-symbols-outlined text-[18px] text-outline">expand_more</span>
            </button>
            <button
              disabled={registrations.length === 0}
              className="h-10 px-5 bg-surface-container-high text-outline cursor-not-allowed text-label-lg rounded-full flex items-center gap-2 opacity-60"
            >
              <span className="material-symbols-outlined text-[18px]">file_download</span>
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Registrations', value: loading ? '…' : String(registrations.length), sub: 'athletes', note: 'No registered participants yet', icon: 'how_to_reg', color: 'text-primary', bar: 'bg-primary', pct: Math.min(100, registrations.length) },
          { label: 'Active Sessions', value: '0', sub: 'sessions', note: 'Awaiting scheduled events', icon: 'calendar_month', color: 'text-secondary', bar: 'bg-secondary', pct: 0 },
          { label: 'Check-In Rate', value: '--%', sub: 'ground attendance', note: 'Calculated during live sessions', icon: 'fact_check', color: 'text-warning', bar: 'bg-warning', pct: 0 },
          { label: 'Participation Model', value: '100% Free', sub: '', note: 'Default community access policy', icon: 'volunteer_activism', color: 'text-success', bar: 'bg-success', pct: 100 },
        ].map((card, i) => (
          <div key={i} className="bg-surface-container-low p-6 rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden hover:bg-surface-container transition-all">
            <div className="flex items-center justify-between">
              <span className="text-label-sm uppercase tracking-wider text-outline font-semibold">{card.label}</span>
              <div className={`w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center ${card.color}`}>
                <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
              </div>
            </div>
            <div className="mt-4 flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className={`text-display-sm font-bold ${i === 3 ? 'text-success' : 'text-on-surface'}`}>{card.value}</span>
                {card.sub && <span className="text-label-md text-outline">{card.sub}</span>}
              </div>
              <span className="text-body-sm text-on-surface-variant mt-1">{card.note}</span>
            </div>
            <div className="w-full bg-surface-container-highest h-1 rounded-full mt-4 overflow-hidden">
              <div className={`${card.bar} h-full rounded-full`} style={{ width: `${card.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Search + Status filter */}
      <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-xl">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
          <input
            className="w-full bg-surface-container-low hover:bg-surface-container focus:bg-surface-container-lowest pl-11 pr-4 py-2.5 rounded-xl text-body-sm text-on-surface placeholder:text-outline outline-none transition-all focus:ring-2 focus:ring-primary/20"
            placeholder="Search participant by name, phone (+260...), or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {[
            { key: 'all', label: 'All', count: registrations.length },
            { key: 'confirmed', label: 'Confirmed', count: confirmed },
            { key: 'waitlist', label: 'Waitlist', count: waitlisted },
            { key: 'cancelled', label: 'Cancelled', count: cancelled },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-4 py-1.5 rounded-lg text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap ${statusFilter === tab.key ? 'bg-secondary-container text-on-secondary-fixed' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-label-sm font-bold ${statusFilter === tab.key ? 'bg-surface-container-lowest text-on-surface' : 'bg-surface-container-low text-outline'}`}>{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
        <div className="bg-surface-container-low px-6 py-3 flex items-center text-outline text-label-sm uppercase tracking-wider">
          <div className="w-10 flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">check_box_outline_blank</span>
          </div>
          <div className="flex-1 px-2">Participant Name</div>
          <div className="w-40 hidden sm:block px-2">Contact</div>
          <div className="w-32 hidden md:block px-2">Registered</div>
          <div className="w-24 text-center px-2">Status</div>
          <div className="w-12 text-center">Action</div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined animate-spin text-[28px]">progress_activity</span>
            <p className="mt-2 text-body-sm">Loading registrations…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center px-6">
            <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl transform scale-110" />
              <div className="relative w-36 h-36 rounded-full bg-surface-container-low flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-[48px] text-primary/60">how_to_reg</span>
              </div>
            </div>
            <h3 className="text-title-lg font-semibold text-on-surface max-w-md">No Registrations Yet</h3>
            <p className="text-body-md text-on-surface-variant max-w-lg mt-2">
              Participant registrations will appear here when community members sign up for events through the Defined Style Zambia website.
            </p>
          </div>
        ) : filtered.map(r => (
          <div key={r.id} className="flex items-center px-6 py-4 border-t border-outline-variant/10 hover:bg-surface-container-low transition-colors">
            <div className="w-10 flex items-center justify-center">
              <input type="checkbox" className="rounded" />
            </div>
            <div className="flex-1 px-2 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-label-lg font-bold flex-shrink-0">
                {r.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-title-sm font-semibold text-on-surface">{r.name}</span>
                <span className="text-body-sm text-outline truncate">{r.email}</span>
              </div>
            </div>
            <div className="w-40 hidden sm:block px-2 text-body-sm text-on-surface">
              {r.phone || r.email}
            </div>
            <div className="w-32 hidden md:block px-2 text-body-sm text-on-surface-variant">
              {fmtDate(r.created_at)}
            </div>
            <div className="w-24 text-center px-2">
              <span className={`px-2 py-0.5 rounded-full text-label-sm font-semibold ${statusBadge(r.status)}`}>
                {r.status || 'Confirmed'}
              </span>
            </div>
            <div className="w-12 text-center">
              <button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors">
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
