'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface AboutContent {
  hero: { heading: string; subheading: string }
  story: { heading: string; body: string; founded_year: string; location: string }
  founder: { name: string; title: string; bio: string; quote: string; photo_url: string }
  pillars: Array<{ icon: string; heading: string; body: string }>
  vision: { heading: string; body: string }
  cta: { heading: string; subheading: string; btn_label: string }
}

const DEFAULT: AboutContent = {
  hero: { heading: 'Championing a Culture of Movement Across Zambia', subheading: 'Headquartered in Lusaka with nationwide operational reach, we build healthier workplaces and communities through structured kinetic conditioning, ergonomic corporate initiatives, and inclusive mass fitness.' },
  story: { heading: 'Our Organizational Background', body: 'Defined Style Health & Fitness Zambia was founded in 2013 to transform personal health paradigms into sustainable community and corporate productivity through structured movement programmes.', founded_year: '2013', location: 'Twinpalm Drive 261 Ibex, Lusaka, Zambia' },
  founder: { name: 'Makungo Muyembe', title: 'Founder & Head Coach — The Fitness Cyborg', bio: 'Makungo Muyembe has dedicated over a decade to making fitness accessible and joyful for all Zambians, earning the nickname "The Fitness Cyborg" for his relentless dedication to movement.', quote: 'Fitness should be accessible to everyone, everywhere.', photo_url: '' },
  pillars: [
    { icon: 'favorite', heading: 'Preventative Health First', body: 'We focus on movement as medicine — building long-term wellness habits before illness strikes.' },
    { icon: 'groups', heading: 'Civic Inclusivity', body: 'Open sessions, free community events, and outreach programmes that welcome all ages and fitness levels.' },
    { icon: 'map', heading: 'Decentralized Provincial Outreach', body: 'Active deployments across all 10 provinces, bringing structured fitness to every corner of Zambia.' },
  ],
  vision: { heading: 'The Vision of The Fitness Cyborg', body: 'To build a Zambia where every citizen has access to quality, affordable fitness programming that strengthens both body and community.' },
  cta: { heading: 'Your Health Is Your Greatest Investment', subheading: 'Join the movement. Live better. Move more.', btn_label: 'Get In Touch' },
}

const SECTIONS = [
  { key: 'hero', label: 'Hero Banner', icon: 'web_asset', num: '01' },
  { key: 'story', label: 'Our Story', icon: 'history_edu', num: '02' },
  { key: 'founder', label: 'Founder Profile', icon: 'person', num: '03' },
  { key: 'pillars', label: 'Mission Pillars', icon: 'hub', num: '04' },
  { key: 'vision', label: 'Vision & Values', icon: 'visibility', num: '05' },
  { key: 'cta', label: 'Bottom CTA', icon: 'campaign', num: '06' },
] as const

export default function AboutPage() {
  const [content, setContent] = useState<AboutContent>({ ...DEFAULT })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [openSection, setOpenSection] = useState<string>('hero')

  useEffect(() => {
    fetch('/api/page-content/about')
      .then(r => r.json())
      .then(d => {
        if (d && typeof d === 'object' && Object.keys(d).length > 0) {
          setContent(prev => ({
            ...prev, ...d,
            pillars: d.pillars ?? prev.pillars,
          }))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const set = <S extends keyof AboutContent>(section: S, field: keyof AboutContent[S], value: unknown) =>
    setContent(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }))

  const setPillar = (i: number, field: keyof AboutContent['pillars'][0], value: string) =>
    setContent(prev => {
      const pillars = [...prev.pillars]
      pillars[i] = { ...pillars[i], [field]: value }
      return { ...prev, pillars }
    })

  const handleSave = async () => {
    setSaving(true); setError(''); setSaved(false)
    const res = await fetch('/api/page-content/about', {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(content),
    })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  if (loading) return (
    <div className="p-6 flex items-center gap-2 text-on-surface-variant">
      <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
    </div>
  )

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm mb-1">
            <span>CMS Portal</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">About Page</span>
          </nav>
          <h1 className="text-display-sm font-display-sm text-on-surface">About Us Page</h1>
          <p className="text-body-md text-on-surface-variant mt-1">Edit the content displayed on about-us.html</p>
        </div>
        <div className="flex gap-2">
          {saved && <span className="flex items-center gap-1 text-success text-label-md"><span className="material-symbols-outlined text-[18px]">check_circle</span>Saved</span>}
          {error && <span className="text-error text-label-md">{error}</span>}
          <button onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-on-primary hover:bg-primary/90 disabled:opacity-60 transition-colors font-semibold text-label-lg shrink-0">
            <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {SECTIONS.map(sec => (
          <div key={sec.key} className="bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden">
            <button
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-surface-container transition-colors text-left"
              onClick={() => setOpenSection(openSection === sec.key ? '' : sec.key)}
            >
              <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-[20px]">{sec.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-label-sm text-outline uppercase tracking-wider">{sec.num}</span>
                <p className="text-title-sm font-semibold text-on-surface">{sec.label}</p>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px] transition-transform duration-200" style={{ transform: openSection === sec.key ? 'rotate(180deg)' : 'rotate(0deg)' }}>expand_more</span>
            </button>

            {openSection === sec.key && (
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/20 space-y-4">
                {sec.key === 'hero' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Main Heading</label>
                      <input value={content.hero.heading} onChange={e => set('hero', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Subheading</label>
                      <textarea value={content.hero.subheading} onChange={e => set('hero', 'subheading', e.target.value)} rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                    </div>
                  </>
                )}

                {sec.key === 'story' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Section Heading</label>
                      <input value={content.story.heading} onChange={e => set('story', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Body Text</label>
                      <textarea value={content.story.body} onChange={e => set('story', 'body', e.target.value)} rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-label-md font-semibold text-on-surface mb-1.5">Founded Year</label>
                        <input value={content.story.founded_year} onChange={e => set('story', 'founded_year', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" placeholder="2013" />
                      </div>
                      <div>
                        <label className="block text-label-md font-semibold text-on-surface mb-1.5">Location</label>
                        <input value={content.story.location} onChange={e => set('story', 'location', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                    </div>
                  </>
                )}

                {sec.key === 'founder' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-label-md font-semibold text-on-surface mb-1.5">Name</label>
                        <input value={content.founder.name} onChange={e => set('founder', 'name', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div>
                        <label className="block text-label-md font-semibold text-on-surface mb-1.5">Title / Role</label>
                        <input value={content.founder.title} onChange={e => set('founder', 'title', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Bio</label>
                      <textarea value={content.founder.bio} onChange={e => set('founder', 'bio', e.target.value)} rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Featured Quote</label>
                      <input value={content.founder.quote} onChange={e => set('founder', 'quote', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="A memorable quote from the founder" />
                    </div>
                    <ImageUpload label="Founder Photo" value={content.founder.photo_url} onChange={url => set('founder', 'photo_url', url)} />
                  </>
                )}

                {sec.key === 'pillars' && (
                  <div className="space-y-6">
                    {content.pillars.map((p, i) => (
                      <div key={i} className="bg-surface-container rounded-xl p-4 space-y-3">
                        <p className="text-label-md font-semibold text-primary">Pillar {i + 1}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-label-sm text-on-surface-variant mb-1">Heading</label>
                            <input value={p.heading} onChange={e => setPillar(i, 'heading', e.target.value)}
                              className="w-full px-3 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                          </div>
                          <div>
                            <label className="block text-label-sm text-on-surface-variant mb-1">Icon (Material Symbol name)</label>
                            <input value={p.icon} onChange={e => setPillar(i, 'icon', e.target.value)}
                              className="w-full px-3 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="e.g. favorite, groups, map" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-label-sm text-on-surface-variant mb-1">Description</label>
                          <textarea value={p.body} onChange={e => setPillar(i, 'body', e.target.value)} rows={2}
                            className="w-full px-3 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {sec.key === 'vision' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Section Heading</label>
                      <input value={content.vision.heading} onChange={e => set('vision', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Vision Statement</label>
                      <textarea value={content.vision.body} onChange={e => set('vision', 'body', e.target.value)} rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                    </div>
                  </>
                )}

                {sec.key === 'cta' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Heading</label>
                      <input value={content.cta.heading} onChange={e => set('cta', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Subheading</label>
                      <input value={content.cta.subheading} onChange={e => set('cta', 'subheading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Button Label</label>
                      <input value={content.cta.btn_label} onChange={e => set('cta', 'btn_label', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-on-primary hover:bg-primary/90 disabled:opacity-60 transition-colors font-semibold text-label-lg">
          <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
          {saving ? 'Saving…' : 'Save All Changes'}
        </button>
      </div>
    </div>
  )
}
