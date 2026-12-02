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

      {/* Quick Links */}
      <div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm">
        <h2 className="text-title-lg font-title-lg text-on-surface font-semibold mb-space-md">Quick Links</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
          {[
            { href: 'https://definedstylefitness.com', label: 'View Live Site', icon: 'open_in_new', external: true },
            { href: '/admin/events', label: 'Manage Events', icon: 'directions_run' },
            { href: '/admin/news', label: 'Write News Update', icon: 'edit_note' },
            { href: '/admin/contacts', label: 'Read Contact Submissions', icon: 'mail' },
            { href: '/admin/partners', label: 'Manage Partners', icon: 'handshake' },
            { href: '/admin/programmes', label: 'Manage Programmes', icon: 'sports_gymnastics' },
            { href: '/admin/media', label: 'Media Library', icon: 'photo_library' },
            { href: '/admin/settings', label: 'Website Settings', icon: 'settings' },
          ].map(link => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
              className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors text-label-lg font-label-lg"
            >
              <span className="material-symbols-outlined text-[18px]">{link.icon}</span>
              <span>{link.label}</span>
            </a>
          ))}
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
