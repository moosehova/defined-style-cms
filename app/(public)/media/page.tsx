import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Media & Press — Defined Style Health & Fitness Zambia',
  description: 'Latest news, press releases, and media coverage from Defined Style Health & Fitness Zambia.',
}

const articles = [
  {
    category: 'Press Release', date: 'December 2026',
    title: 'Defined Style Expands Aerobics Mania to All 10 Provinces of Zambia',
    excerpt: 'Defined Style Health & Fitness Zambia announces the nationwide expansion of its flagship Aerobics Mania series, bringing free community fitness sessions to every province.',
    icon: 'newspaper',
  },
  {
    category: 'Corporate Wellness', date: 'November 2026',
    title: '120+ Organizations Now on Corporate Wellness Retainer with Defined Style',
    excerpt: 'The organization celebrates a milestone as corporate wellness uptake continues to grow across Lusaka and the Copperbelt, with new retainers from banking and mining sectors.',
    icon: 'business_center',
  },
  {
    category: 'Events', date: 'October 2026',
    title: 'Aerobics Mania Lusaka Draws Record Attendance at OYDC Stadium',
    excerpt: 'The latest Aerobics Mania session at OYDC Stadium broke previous attendance records, with over 5,000 participants joining the morning workout.',
    icon: 'stadium',
  },
  {
    category: 'Community', date: 'September 2026',
    title: 'Defined Style Launches Free Provincial Bootcamp Initiative',
    excerpt: 'A new community outreach initiative will bring free, instructor-led bootcamp sessions to underserved communities across five provinces starting Q4 2026.',
    icon: 'volunteer_activism',
  },
  {
    category: 'Marathons', date: 'August 2026',
    title: 'Lusaka Running Circuit 2026: Defined Style Supports 3,000 Runners',
    excerpt: 'Defined Style provided training support, hydration stations, and certified medical personnel for the annual Lusaka Running Circuit, backing over 3,000 participants.',
    icon: 'sprint',
  },
  {
    category: 'Media Feature', date: 'July 2026',
    title: 'The Fitness Cyborg: How Makungo Muyembe Built Zambia\'s Largest Fitness Brand',
    excerpt: 'A feature profile on Defined Style founder Makungo Muyembe and the decade-long journey building Aerobics Mania into Zambia\'s most recognized fitness institution.',
    icon: 'person',
  },
]

const mediaAssets = [
  { type: 'Brand Guidelines', icon: 'style', desc: 'Official logos, colors, and usage guidelines' },
  { type: 'Press Kit', icon: 'folder', desc: 'High-resolution images and official bios' },
  { type: 'Fact Sheet', icon: 'description', desc: 'Key statistics and organizational overview' },
  { type: 'Media Contacts', icon: 'contacts', desc: 'Press and media enquiry contacts' },
]

export default function MediaPage() {
  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-space-xl border-b border-outline-variant/20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg text-center relative z-10">
          <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-highest text-primary font-label-md text-label-md uppercase tracking-wider mb-space-sm">
            <span className="material-symbols-outlined text-sm">newspaper</span>
            <span>Media &amp; Press</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg lg:text-[42px] lg:leading-[50px] font-bold text-on-surface tracking-tight max-w-3xl mx-auto">
            News &amp; Press Room
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl mx-auto">
            The latest news, press releases, and media coverage from Defined Style Health &amp; Fitness Zambia — Zambia&apos;s premier wellness institution.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="mb-space-lg flex items-center justify-between flex-wrap gap-space-md">
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Latest Stories</span>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">News &amp; Press Releases</h2>
          </div>
          <div className="flex gap-space-sm flex-wrap">
            {['All', 'Press Release', 'Events', 'Community', 'Corporate'].map((f, i) => (
              <span key={f} className={`h-8 px-space-md rounded-lg font-label-md text-label-md inline-flex items-center ${i === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'}`}>
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Featured article */}
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/20 mb-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-72 lg:h-auto bg-surface-container-high flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
              <span className="material-symbols-outlined text-8xl text-primary/20">newspaper</span>
            </div>
            <div className="p-space-lg lg:p-space-xl flex flex-col justify-center gap-space-md">
              <span className="font-label-sm text-label-sm px-2 py-1 rounded-full bg-primary text-on-primary w-fit">Featured · {articles[0].date}</span>
              <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">{articles[0].title}</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">{articles[0].excerpt}</p>
              <Link href="/contact" className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:gap-space-sm transition-all w-fit">
                Read Full Release
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {articles.slice(1).map(article => (
            <div key={article.title} className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-outline-variant/20 flex flex-col">
              <div className="h-48 bg-surface-container-high flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <span className="material-symbols-outlined text-7xl text-primary/20">{article.icon}</span>
                <span className="absolute top-space-sm left-space-sm font-label-sm text-label-sm px-2 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur text-on-surface">
                  {article.category}
                </span>
              </div>
              <div className="p-space-lg flex flex-col flex-1 gap-space-sm">
                <span className="font-label-sm text-label-sm text-outline">{article.date}</span>
                <h3 className="font-title-lg text-title-lg font-semibold text-on-surface leading-snug">{article.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed flex-1">{article.excerpt}</p>
                <Link href="/contact" className="mt-space-sm inline-flex items-center gap-space-xs font-label-md text-label-md text-primary hover:gap-space-sm transition-all">
                  Read More
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Media Assets */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin lg:px-margin-lg">
          <div className="mb-space-lg">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-semibold">Press Resources</span>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">Media Assets</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {mediaAssets.map(asset => (
              <div key={asset.type} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20 flex flex-col gap-space-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">{asset.icon}</span>
                </div>
                <h3 className="font-title-md text-title-md font-semibold text-on-surface">{asset.type}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">{asset.desc}</p>
                <Link href="/contact" className="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary hover:gap-space-sm transition-all mt-space-xs">
                  Request Access
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-[1280px] mx-auto px-margin lg:px-margin-lg py-space-xl">
        <div className="bg-primary text-on-primary rounded-3xl p-space-lg shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline-md text-headline-md font-bold text-white">Media Enquiries</h2>
            <p className="font-body-md text-body-md text-white/90 mt-space-xs">
              For press interviews, media partnerships, or high-resolution assets, contact our communications team.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <Link href="/contact" className="px-7 h-12 rounded-full bg-white text-primary font-label-lg text-label-lg font-bold hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center">
              Contact Press Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
