import sql from '@/lib/db'

interface Article {
  id: number; title: string; excerpt?: string; category: string; image_url?: string; published_at?: string
}

async function getArticles(): Promise<Article[]> {
  try {
    return await sql`SELECT * FROM news WHERE published=true ORDER BY published_at DESC` as Article[]
  } catch {
    return []
  }
}

export const metadata = { title: 'Media & Press — Defined Style Fitness' }

function fmtDate(d?: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-ZM', { day: 'numeric', month: 'long', year: 'numeric' })
}

const categoryColors: Record<string, string> = {
  organization: 'bg-primary/10 text-primary',
  event: 'bg-tertiary/10 text-tertiary',
  press: 'bg-secondary/10 text-secondary',
  health: 'bg-success/10 text-success',
}

export default async function MediaPage() {
  const articles = await getArticles()
  const featured = articles[0]
  const rest = articles.slice(1)

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Media &amp; Press</h1>
            <p className="text-xl text-on-primary/80">
              News, announcements, and stories from the Defined Style community.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {articles.length === 0 ? (
            <div className="text-center py-24 text-on-surface-variant">
              <span className="material-symbols-outlined text-6xl mb-4 opacity-30">newspaper</span>
              <p className="text-xl">No articles published yet.</p>
            </div>
          ) : (
            <>
              {/* Featured article */}
              {featured && (
                <div className="mb-12">
                  <h2 className="text-lg font-semibold text-on-surface-variant mb-5 uppercase tracking-wide text-sm">Latest</h2>
                  <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <div className="h-72 lg:h-auto bg-primary/5 relative overflow-hidden">
                        {featured.image_url ? (
                          <img src={featured.image_url} alt={featured.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-7xl text-primary/15">newspaper</span>
                          </div>
                        )}
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${categoryColors[featured.category] || 'bg-surface-container text-on-surface-variant'}`}>
                            {featured.category?.replace(/_/g, ' ')}
                          </span>
                          {featured.published_at && (
                            <span className="text-xs text-on-surface-variant">{fmtDate(featured.published_at)}</span>
                          )}
                        </div>
                        <h2 className="text-2xl font-bold text-on-surface mb-3">{featured.title}</h2>
                        {featured.excerpt && (
                          <p className="text-on-surface-variant leading-relaxed">{featured.excerpt}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* More articles */}
              {rest.length > 0 && (
                <>
                  <h2 className="text-lg font-semibold text-on-surface-variant mb-5 uppercase tracking-wide text-sm">More Stories</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rest.map(article => (
                      <article key={article.id} className="bg-white rounded-xl border border-outline-variant overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                        <div className="h-44 bg-primary/5 relative overflow-hidden">
                          {article.image_url ? (
                            <img src={article.image_url} alt={article.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="material-symbols-outlined text-5xl text-primary/15">newspaper</span>
                            </div>
                          )}
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${categoryColors[article.category] || 'bg-surface-container text-on-surface-variant'}`}>
                              {article.category?.replace(/_/g, ' ')}
                            </span>
                            {article.published_at && (
                              <span className="text-xs text-on-surface-variant">{fmtDate(article.published_at)}</span>
                            )}
                          </div>
                          <h3 className="font-semibold text-on-surface mb-2 flex-1">{article.title}</h3>
                          {article.excerpt && (
                            <p className="text-sm text-on-surface-variant line-clamp-3 mt-1">{article.excerpt}</p>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
