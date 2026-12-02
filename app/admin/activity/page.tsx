'use client'
import { useState, useEffect } from 'react'

interface ActivityItem {
  id: string
  type: string
  name: string
  action: string
  at: string
}

const TYPE_CONFIG: Record<string, { icon: string; label: string; color: string }> = {
  event: { icon: 'event', label: 'Event', color: 'text-primary bg-primary/10' },
  news: { icon: 'newspaper', label: 'News', color: 'text-secondary bg-secondary/10' },
  programme: { icon: 'sports_gymnastics', label: 'Programme', color: 'text-tertiary bg-tertiary/10' },
  partner: { icon: 'handshake', label: 'Partner', color: 'text-primary bg-primary/10' },
  registration: { icon: 'how_to_reg', label: 'Registration', color: 'text-success bg-success/10' },
  contact: { icon: 'mail', label: 'Contact', color: 'text-primary bg-primary/10' },
  partnership_enquiry: { icon: 'contact_page', label: 'Partnership', color: 'text-secondary bg-secondary/10' },
  media: { icon: 'photo_library', label: 'Media', color: 'text-tertiary bg-tertiary/10' },
}

function timeAgo(d: string) {
  const diff = Date.now() - new Date(d).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function ActivityPage() {
  const [items, setItems] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch('/api/activity').then(r => r.json()).then(d => {
      setItems(Array.isArray(d) ? d : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const types = ['all', ...Array.from(new Set(items.map(i => i.type)))]
  const displayed = filter === 'all' ? items : items.filter(i => i.type === filter)

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-display-sm font-display-sm text-on-surface mb-1">Activity Log</h1>
        <p className="text-body-md text-on-surface-variant">Recent content changes and form submissions across the platform.</p>
      </div>

      <div className="max-w-full overflow-x-auto mb-5">
        <div className="flex items-center gap-2 p-1 rounded-xl bg-surface-container w-fit min-w-0">
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-label-md whitespace-nowrap transition-colors capitalize ${filter === t ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'}`}>
              {t === 'all' ? 'All' : (TYPE_CONFIG[t]?.label || t)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-16 text-on-surface-variant">
          <span className="material-symbols-outlined text-[48px] mb-3 block">history</span>
          <p className="text-body-lg">No activity yet.</p>
          <p className="text-body-sm mt-2">Content changes and form submissions will appear here.</p>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-outline-variant/30" />
          <div className="space-y-1">
            {displayed.map(item => {
              const cfg = TYPE_CONFIG[item.type] || { icon: 'circle', label: item.type, color: 'text-on-surface-variant bg-surface-container' }
              return (
                <div key={item.id} className="flex items-start gap-4 pl-4 py-3 rounded-xl hover:bg-surface-container/50 transition-colors">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 z-10 ${cfg.color}`}>
                    <span className="material-symbols-outlined text-[12px]">{cfg.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-body-sm text-on-surface">
                      <span className="font-medium capitalize">{item.action}</span>
                      {' '}<span className="text-primary font-medium truncate">{item.name}</span>
                    </p>
                    <p className="text-label-sm text-on-surface-variant mt-0.5 flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide ${cfg.color}`}>{cfg.label}</span>
                      <span>·</span>
                      <span>{timeAgo(item.at)}</span>
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
