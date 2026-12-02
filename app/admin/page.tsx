import sql from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function Dashboard() {
  const [events, news, contacts] = await Promise.all([
    sql`SELECT COUNT(*) as c FROM events`,
    sql`SELECT COUNT(*) as c FROM news WHERE published=true`,
    sql`SELECT COUNT(*) as c FROM contact_submissions WHERE read=false`,
  ])
  const upcoming = await sql`SELECT COUNT(*) as c FROM events WHERE status='upcoming' AND event_date >= CURRENT_DATE`

  const stats = [
    { label: 'Total Events', value: events[0].c, icon: '📅', color: 'bg-blue-50 border-blue-200' },
    { label: 'Upcoming Events', value: upcoming[0].c, icon: '🔜', color: 'bg-green-50 border-green-200' },
    { label: 'Published News', value: news[0].c, icon: '📰', color: 'bg-purple-50 border-purple-200' },
    { label: 'Unread Forms', value: contacts[0].c, icon: '📬', color: 'bg-orange-50 border-orange-200' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className={`border rounded-xl p-5 ${s.color}`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="text-3xl font-black">{s.value}</div>
            <div className="text-sm text-gray-600 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold mb-3">Quick Links</h2>
        <div className="space-y-2 text-sm">
          <a href="https://defined-style-zambia.vercel.app" target="_blank" className="text-blue-600 hover:underline block">
            🌐 View Live Site →
          </a>
          <a href="/admin/events" className="text-blue-600 hover:underline block">➕ Add New Event</a>
          <a href="/admin/news" className="text-blue-600 hover:underline block">✍️ Write News Update</a>
          <a href="/admin/contacts" className="text-blue-600 hover:underline block">📬 Read Contact Submissions</a>
        </div>
      </div>
    </div>
  )
}
