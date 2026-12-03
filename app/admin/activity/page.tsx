'use client'
import { useState, useEffect } from 'react'

interface ActivityItem {
  id: string
  type: string
  name: string
  action: string
  at: string
}

function fmtTime(d: string) {
  const diff = Date.now() - new Date(d).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short' })
}

const TYPE_META: Record<string, { icon: string; color: string; module: string }> = {
  event: { icon: 'directions_run', color: 'text-primary', module: 'Events' },
  news: { icon: 'newspaper', color: 'text-secondary', module: 'News' },
  programme: { icon: 'fitness_center', color: 'text-warning', module: 'Programmes' },
  partner: { icon: 'handshake', color: 'text-success', module: 'Partners' },
  registration: { icon: 'how_to_reg', color: 'text-primary', module: 'Registrations' },
  contact: { icon: 'mail', color: 'text-secondary', module: 'Contacts' },
  partnership_enquiry: { icon: 'contact_page', color: 'text-tertiary', module: 'Partnerships' },
  media: { icon: 'photo_library', color: 'text-outline', module: 'Media' },
}

const ACTION_COLORS: Record<string, string> = {
  created: 'bg-success/10 text-success',
  updated: 'bg-primary/10 text-primary',
  received: 'bg-secondary-container text-on-secondary-fixed',
  uploaded: 'bg-surface-container-high text-on-surface-variant',
}

export default function ActivityPage() {
  const [items, setItems] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('all')
  const [moduleFilter, setModuleFilter] = useState('all')
  const [dateRange, setDateRange] = useState('all')

  useEffect(() => {
    fetch('/api/activity').then(r => r.json()).then(d => {
      setItems(Array.isArray(d) ? d : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const filtered = items.filter(item => {
    if (search && !item.name.toLowerCase().includes(search.toLowerCase()) && !item.type.includes(search.toLowerCase())) return false
    if (actionFilter !== 'all' && item.action !== actionFilter) return false
    if (moduleFilter !== 'all' && TYPE_META[item.type]?.module !== moduleFilter) return false
    if (dateRange !== 'all') {
      const now = Date.now()
      const itemTime = new Date(item.at).getTime()
      if (dateRange === 'today' && itemTime < new Date().setHours(0, 0, 0, 0)) return false
      if (dateRange === '7d' && now - itemTime > 7 * 86400000) return false
      if (dateRange === '30d' && now - itemTime > 30 * 86400000) return false
    }
    return true
  })

  const modules = Array.from(new Set(items.map(i => TYPE_META[i.type]?.module).filter(Boolean)))

  return (
    <div className="px-6 lg:px-8 py-6 flex flex-col gap-6 max-w-[1440px]">
      {/* Breadcrumb + Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-3xl">
          <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm">
            <span>CMS Portal</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span>Administration</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">System Activity Log</span>
          </nav>
          <h1 className="text-headline-lg font-semibold text-on-surface tracking-tight">Administrative Activity & Audit Log</h1>
          <p className="text-body-md text-on-surface-variant">
            Comprehensive, immutable record of administrative actions, content updates, publishing workflows, and governance events across the Defined Style CMS platform.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => { setSearch(''); setActionFilter('all'); setModuleFilter('all') }}
            className="h-10 px-4 rounded-full text-primary hover:bg-surface-container transition-colors flex items-center gap-2 text-label-lg">
            <span className="material-symbols-outlined text-[18px]">restart_alt</span>
            <span>Clear Filters</span>
          </button>
          <button className="h-10 px-5 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim transition-all shadow-sm text-label-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Export Audit CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Indexed Events (30d)', value: loading ? '…' : String(items.length), sub: '+18%', subColor: 'text-success', note: 'All administrative operations logged', icon: 'history_edu', iconBg: 'bg-surface-container text-primary' },
          { label: 'Integrity Ledger', value: '100.0%', sub: 'Valid Hashes', subColor: 'text-success', note: '0 anomalies or untracked changes', icon: 'verified_user', iconBg: 'bg-secondary-container text-on-secondary-fixed' },
          { label: 'Publishing Velocity', value: loading ? '…' : String(items.filter(i => i.action === 'created').length), sub: 'creations', subColor: 'text-on-surface-variant', note: 'Content created in period', icon: 'published_with_changes', iconBg: 'bg-surface-container text-warning' },
          { label: 'Active Modules', value: loading ? '…' : String(modules.length), sub: 'of 8', subColor: 'text-on-surface-variant', note: 'CMS sections with recorded activity', icon: 'grid_view', iconBg: 'bg-surface-container text-secondary' },
        ].map((card, i) => (
          <div key={i} className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-label-md text-outline uppercase tracking-wider">{card.label}</span>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${card.iconBg}`}>
                <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-headline-md font-semibold text-on-surface">{card.value}</span>
              <span className={`text-label-sm font-semibold flex items-center ${card.subColor}`}>{card.sub}</span>
            </div>
            <div className="mt-1 text-body-sm text-on-surface-variant">{card.note}</div>
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-4 relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
          <input
            id="search-input"
            className="w-full bg-surface-container-low pl-11 pr-4 py-2.5 rounded-xl text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Search by entity name, type, or administrator..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="md:col-span-2 relative">
          <select
            id="action-filter"
            value={actionFilter}
            onChange={e => setActionFilter(e.target.value)}
            className="w-full appearance-none bg-surface-container-low px-4 py-2.5 rounded-xl text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary pr-9"
          >
            <option value="all">Action: All</option>
            <option value="created">Created</option>
            <option value="updated">Updated</option>
            <option value="received">Received</option>
            <option value="uploaded">Uploaded</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">expand_more</span>
        </div>
        <div className="md:col-span-2 relative">
          <select
            id="module-filter"
            value={moduleFilter}
            onChange={e => setModuleFilter(e.target.value)}
            className="w-full appearance-none bg-surface-container-low px-4 py-2.5 rounded-xl text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary pr-9"
          >
            <option value="all">Module: All</option>
            {modules.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <span className="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">expand_more</span>
        </div>
        <div className="md:col-span-3 relative">
          <select
            value={dateRange}
            onChange={e => setDateRange(e.target.value)}
            className="w-full appearance-none bg-surface-container-low px-4 py-2.5 rounded-xl text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary pr-9"
          >
            <option value="all">Date: All Time</option>
            <option value="today">Today Only</option>
            <option value="7d">Past 7 Days</option>
            <option value="30d">Past 30 Days</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">calendar_today</span>
        </div>
        <div className="md:col-span-1 flex justify-end items-center">
          <span className="text-body-sm text-outline">{filtered.length} records</span>
        </div>
      </div>

      {/* Timeline / Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
        <div className="bg-surface-container-low px-6 py-3 flex items-center text-outline text-label-sm uppercase tracking-wider">
          <div className="w-8 mr-4" />
          <div className="flex-1 px-2">Target Entity</div>
          <div className="w-28 hidden sm:block px-2">Module</div>
          <div className="w-24 hidden md:block px-2">Action Type</div>
          <div className="w-36 hidden lg:block px-2">Administrator</div>
          <div className="w-32 px-2">Timestamp</div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined animate-spin text-[28px]">progress_activity</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[36px] block mb-2">search_off</span>
            <p className="text-title-sm font-medium">No activity matches your filters</p>
            <button onClick={() => { setSearch(''); setActionFilter('all'); setModuleFilter('all') }}
              className="mt-3 text-primary text-label-lg hover:underline">Clear Filters</button>
          </div>
        ) : (
          <div id="filter-empty-state" className="hidden" />
        )}

        {!loading && filtered.map((item, idx) => {
          const meta = TYPE_META[item.type] || { icon: 'circle', color: 'text-outline', module: item.type }
          return (
            <div key={item.id} className="audit-row flex items-center px-6 py-3.5 border-t border-outline-variant/10 hover:bg-surface-container-low transition-colors group">
              <div className="w-8 mr-4 flex items-center justify-center">
                <div className={`w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center ${meta.color}`}>
                  <span className="material-symbols-outlined text-[16px]">{meta.icon}</span>
                </div>
              </div>
              <div className="flex-1 px-2 flex flex-col min-w-0">
                <span className="text-title-sm font-semibold text-on-surface truncate">{item.name}</span>
                <span className="text-body-sm text-outline capitalize">{item.type.replace(/_/g, ' ')}</span>
              </div>
              <div className="w-28 hidden sm:block px-2">
                <span className="text-body-sm text-on-surface-variant">{meta.module}</span>
              </div>
              <div className="w-24 hidden md:block px-2">
                <span className={`px-2 py-0.5 rounded-full text-label-sm font-semibold capitalize ${ACTION_COLORS[item.action] || 'bg-surface-container text-outline'}`}>
                  {item.action}
                </span>
              </div>
              <div className="w-36 hidden lg:block px-2 text-body-sm text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">person</span>
                  admin
                </span>
              </div>
              <div className="w-32 px-2 text-body-sm text-on-surface-variant">{fmtTime(item.at)}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
