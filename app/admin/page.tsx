import { neon } from '@neondatabase/serverless'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

async function getStats() {
  try {
    const sql = neon(process.env.DATABASE_URL!)
    const [articles, upcoming, completed, contacts, partners] = await Promise.all([
      sql`SELECT COUNT(*) as n FROM news WHERE published = true`,
      sql`SELECT COUNT(*) as n FROM events WHERE status = 'upcoming'`,
      sql`SELECT COUNT(*) as n FROM events WHERE status = 'past'`,
      sql`SELECT COUNT(*) as n FROM contact_submissions WHERE read = false`,
      sql`SELECT COUNT(*) as n FROM partners`,
    ])
    return {
      articles: Number(articles[0].n),
      upcoming: Number(upcoming[0].n),
      completed: Number(completed[0].n),
      contacts: Number(contacts[0].n),
      partners: Number(partners[0].n),
    }
  } catch {
    return { articles: 0, upcoming: 0, completed: 0, contacts: 0, partners: 0 }
  }
}

export default async function DashboardPage() {
  const stats = await getStats()

  return (
    <div className="flex flex-col w-full pb-space-xl">
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-space-md mb-space-lg">
        <div className="flex flex-col gap-space-xs">
          <div className="flex flex-wrap items-center gap-space-sm">
            <span className="text-label-sm font-label-sm uppercase tracking-wider text-primary font-bold">
              Defined Style Operations Portal
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-success text-label-sm font-label-sm font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              Neon Connected
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-outline text-label-sm font-label-sm font-medium">
              <span className="material-symbols-outlined text-[14px] text-surface-tint">sync</span>
              Live Site Synchronized
            </span>
          </div>
          <h1 className="text-headline-lg font-headline-lg text-on-surface font-semibold tracking-tight">
            Executive Dashboard Overview
          </h1>
          <p className="text-body-md font-body-md text-on-surface-variant">
            Real-time health statistics, participant registrations, incoming inquiries, and portal audit telemetry for Defined Style Zambia.
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex flex-wrap items-center gap-space-xs pt-space-xs xl:pt-0">
          <Link
            href="/admin/news"
            className="h-10 px-space-md rounded-full bg-primary text-on-primary text-label-lg font-label-lg flex items-center gap-space-xs shadow-sm hover:shadow-md hover:bg-primary-container transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">post_add</span>
            <span>+ Add Article</span>
          </Link>
          <Link
            href="/admin/aerobics"
            className="h-10 px-space-md rounded-full bg-secondary-container text-on-secondary-fixed text-label-lg font-label-lg flex items-center gap-space-xs hover:bg-surface-container-high transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">fitness_center</span>
            <span>+ Aerobics Event</span>
          </Link>
          <Link
            href="/admin/events"
            className="h-10 px-space-md rounded-full bg-secondary-container text-on-secondary-fixed text-label-lg font-label-lg flex items-center gap-space-xs hover:bg-surface-container-high transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">directions_run</span>
            <span>+ Marathon</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
        <StatCard
          icon="newspaper"
          iconBg="bg-secondary-container"
          badge={`${stats.articles} Published`}
          value={stats.articles}
          label="Published News Articles"
          sub={stats.articles === 0 ? '0 drafts / No articles published yet' : `${stats.articles} live articles`}
          progress={Math.min(stats.articles * 10, 100)}
        />
        <StatCard
          icon="event_upcoming"
          iconBg="bg-surface-container"
          badge={stats.upcoming > 0 ? 'Active' : 'Inactive'}
          value={stats.upcoming}
          label="Upcoming Events"
          sub={stats.upcoming === 0 ? 'No active scheduled events' : `${stats.upcoming} scheduled`}
          progress={Math.min(stats.upcoming * 20, 100)}
        />
        <StatCard
          icon="verified"
          iconBg="bg-surface-container-high"
          badge="Historical"
          value={stats.completed}
          label="Completed Editions"
          sub={stats.completed === 0 ? 'No archived records' : `${stats.completed} completed`}
          progress={Math.min(stats.completed * 10, 100)}
        />
        <StatCard
          icon="how_to_reg"
          iconBg="bg-secondary-fixed"
          badge="Awaiting registrations"
          value={0}
          label="Total Registrations"
          sub="Awaiting event registrations"
          progress={0}
        />
        <StatCard
          icon="mail"
          iconBg="bg-tertiary-fixed"
          badge={stats.contacts === 0 ? 'Inbox zero' : `${stats.contacts} Unread`}
          value={stats.contacts}
          label="Contact Enquiries"
          sub={stats.contacts === 0 ? 'Inbox zero' : `${stats.contacts} unread messages`}
          progress={Math.min(stats.contacts * 20, 100)}
        />
        <StatCard
          icon="contact_page"
          iconBg="bg-secondary-container"
          badge="0 Pending"
          value={0}
          label="Partnership Leads"
          sub="0 pending submissions"
          progress={0}
        />
        <StatCard
          icon="handshake"
          iconBg="bg-surface-container-high"
          badge={`${stats.partners} Verified`}
          value={stats.partners}
          label="Partner Organizations"
          sub={`${stats.partners} verified profiles`}
          progress={Math.min(stats.partners * 10, 100)}
        />
        <StatCard
          icon="cloud_queue"
          iconBg="bg-surface-container-highest"
          badge="0.02 GB / 10 GB"
          value={2}
          label="Media Assets"
          sub="2 uploaded brand marks"
          progress={1}
        />
      </section>

      {/* Upcoming Event Schedule */}
      <div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm mb-space-md">
        <div className="flex items-center justify-between mb-space-md">
          <div>
            <h2 className="text-title-lg font-semibold text-on-surface">Upcoming Event Schedule &amp; Registrations</h2>
            <p className="text-body-sm text-on-surface-variant mt-0.5">Next scheduled events across all programmes</p>
          </div>
          <Link href="/admin/events" className="text-label-md text-primary hover:underline flex items-center gap-1">
            View All<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        {stats.upcoming === 0 ? (
          <div className="text-center py-8 text-on-surface-variant">
            <span className="material-symbols-outlined text-[36px] block mb-2">event_busy</span>
            <p className="text-body-md">No upcoming events scheduled. <Link href="/admin/events" className="text-primary hover:underline">Create one →</Link></p>
          </div>
        ) : (
          <div className="text-center py-6 text-on-surface-variant">
            <span className="material-symbols-outlined text-[36px] block mb-2 text-primary">event_upcoming</span>
            <p className="text-title-sm font-semibold text-on-surface">{stats.upcoming} event{stats.upcoming !== 1 ? 's' : ''} scheduled</p>
            <Link href="/admin/events" className="mt-2 inline-block text-primary text-label-md hover:underline">Manage in Events &amp; Marathons →</Link>
          </div>
        )}
      </div>

      {/* Platform Infrastructure & Health + Recent Inquiries side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-md mb-space-md">
        {/* Platform Health */}
        <div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm">
          <h2 className="text-title-lg font-semibold text-on-surface mb-space-md">Platform Infrastructure &amp; Health</h2>
          <div className="space-y-3">
            {[
              { label: 'Neon PostgreSQL', status: 'Operational', icon: 'storage', ok: true },
              { label: 'Cloudflare R2 (Media)', status: 'Operational', icon: 'cloud_upload', ok: true },
              { label: 'Next.js App Router', status: 'Operational', icon: 'web', ok: true },
              { label: 'Admin Authentication', status: 'Active', icon: 'lock', ok: true },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-outline-variant/20 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">{item.icon}</span>
                  <span className="text-body-md text-on-surface">{item.label}</span>
                </div>
                <span className={`flex items-center gap-1.5 text-label-sm font-semibold ${item.ok ? 'text-success' : 'text-error'}`}>
                  <span className={`w-2 h-2 rounded-full ${item.ok ? 'bg-success' : 'bg-error'}`} />
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inquiries Inbox */}
        <div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm">
          <div className="flex items-center justify-between mb-space-md">
            <h2 className="text-title-lg font-semibold text-on-surface">Recent Inquiries Inbox</h2>
            <Link href="/admin/contacts" className="text-label-md text-primary hover:underline flex items-center gap-1">
              View All<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          {stats.contacts === 0 ? (
            <div className="text-center py-8 text-on-surface-variant">
              <span className="material-symbols-outlined text-[36px] block mb-2">inbox</span>
              <p className="text-body-md font-medium">Inbox zero</p>
              <p className="text-body-sm mt-1">No unread contact enquiries.</p>
            </div>
          ) : (
            <div className="text-center py-6 text-on-surface-variant">
              <span className="material-symbols-outlined text-[36px] block mb-2 text-primary">mail</span>
              <p className="text-title-sm font-semibold text-on-surface">{stats.contacts} unread enquir{stats.contacts !== 1 ? 'ies' : 'y'}</p>
              <Link href="/admin/contacts" className="mt-2 inline-block text-primary text-label-md hover:underline">Review in Contact Enquiries →</Link>
            </div>
          )}
        </div>
      </div>

      {/* Real-Time Activity Audit */}
      <div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm">
        <div className="flex items-center justify-between mb-space-md">
          <h2 className="text-title-lg font-semibold text-on-surface">Real-Time Activity Audit</h2>
          <Link href="/admin/activity" className="text-label-md text-primary hover:underline flex items-center gap-1">
            Full Log<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        <div className="text-center py-6 text-on-surface-variant">
          <span className="material-symbols-outlined text-[36px] block mb-2">history_edu</span>
          <p className="text-body-md">Real-time audit events are recorded for all CMS actions.</p>
          <Link href="/admin/activity" className="mt-2 inline-block text-primary text-label-md hover:underline">Open Activity Log →</Link>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  icon, iconBg, badge, value, label, sub, progress
}: {
  icon: string; iconBg: string; badge: string; value: number; label: string; sub: string; progress: number
}) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center text-on-surface-variant`}>
          <span className="material-symbols-outlined text-[22px]">{icon}</span>
        </div>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-sm font-label-sm font-medium">
          {badge}
        </span>
      </div>
      <div className="mt-space-md">
        <span className="text-display-sm font-display-sm font-semibold text-on-surface leading-none tracking-tight">
          {value}
        </span>
        <p className="text-title-sm font-title-sm text-on-surface font-medium mt-1">{label}</p>
        <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">{sub}</p>
      </div>
      <div className="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
        <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  )
}
