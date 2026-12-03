import sql from '@/lib/db'
import Link from 'next/link'

interface Programme {
  id: number; name: string; description: string; full_description?: string; type: string
  image_url?: string; slug?: string; price?: string; schedule?: string; capacity?: number
}

async function getProgrammes(): Promise<Programme[]> {
  try {
    return await sql`SELECT * FROM programmes WHERE active=true ORDER BY sort_order ASC, id ASC` as Programme[]
  } catch {
    return []
  }
}

export const metadata = { title: 'Our Programmes — Defined Style Fitness' }

const typeLabels: Record<string, string> = {
  flagship: 'Flagship',
  group_fitness: 'Group Fitness',
  personal_training: 'Personal Training',
  corporate: 'Corporate',
  youth: 'Youth',
  wellness: 'Wellness',
}

export default async function ProgrammesPage() {
  const programmes = await getProgrammes()
  const types = Array.from(new Set(programmes.map(p => p.type))).filter(Boolean)

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-on-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Our Programmes</h1>
            <p className="text-xl text-on-primary/80">
              Expert-led fitness for every goal, level, and lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Programme types intro */}
      <section className="py-10 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-2 bg-primary text-on-primary text-sm font-medium rounded-full">All</span>
            {types.map(t => (
              <span key={t} className="px-4 py-2 bg-surface border border-outline-variant text-on-surface-variant text-sm rounded-full capitalize">
                {typeLabels[t] || t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {programmes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programmes.map(p => (
                <article key={p.id} className="bg-white rounded-xl overflow-hidden border border-outline-variant hover:shadow-md transition-shadow flex flex-col">
                  <div className="h-52 bg-primary/5 relative overflow-hidden">
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-6xl text-primary/20">fitness_center</span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-on-primary text-xs font-medium rounded-full capitalize">
                      {typeLabels[p.type] || p.type}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-xl font-semibold text-on-surface mb-2">{p.name}</h2>
                    {p.description && <p className="text-on-surface-variant text-sm leading-relaxed mb-4 flex-1">{p.description}</p>}
                    <div className="mt-auto space-y-2 pt-4 border-t border-outline-variant">
                      {p.schedule && (
                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-base">schedule</span>
                          {p.schedule}
                        </div>
                      )}
                      {p.capacity && (
                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-base">groups</span>
                          Capacity: {p.capacity} participants
                        </div>
                      )}
                      {p.price && (
                        <div className="flex items-center justify-between pt-2">
                          <span className="font-semibold text-primary text-lg">{p.price}</span>
                          <Link href="/contact" className="px-4 py-2 bg-primary text-on-primary text-sm font-medium rounded-full hover:bg-primary/90 transition-colors">
                            Enquire
                          </Link>
                        </div>
                      )}
                      {!p.price && (
                        <div className="pt-2">
                          <Link href="/contact" className="inline-flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all">
                            Enquire about this programme <span className="material-symbols-outlined text-base">arrow_forward</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 text-on-surface-variant">
              <span className="material-symbols-outlined text-6xl mb-4 opacity-30">fitness_center</span>
              <p className="text-xl">Programmes coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-container">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-on-primary-container mb-3">Not sure which programme is right for you?</h2>
          <p className="text-on-primary-container/70 mb-6">Our team is happy to help you find the perfect fit for your goals and schedule.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-on-primary font-semibold rounded-full hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-xl">chat</span>
            Talk to Us
          </Link>
        </div>
      </section>
    </>
  )
}
