'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface AerobicsPageContent {
  hero: { heading: string; subheading: string; tagline: string; banner_image_url: string }
  about: { heading: string; body: string; founded_year: string }
  features: Array<{ icon: string; heading: string; body: string }>
  registration: { heading: string; subheading: string; note: string }
  gallery: { heading: string; subheading: string }
}

const DEFAULT: AerobicsPageContent = {
  hero: { heading: 'Aerobics Mania: Move More. Live Better. Inspire Change.', subheading: 'An energetic fitness movement bringing people together through music, dance, aerobics and community participation.', tagline: 'The Official Movement — Since 2013', banner_image_url: '' },
  about: { heading: 'Born to Make Fitness Joyful & Accessible', body: 'Aerobics Mania was founded in 2013 by Makungo Muyembe (widely known across Zambia as "The Fitness Cyborg") with a clear grassroots purpose: to strip away the intimidation of fitness and transform exercise into a joyful, communal experience accessible to every Zambian.', founded_year: '2013' },
  features: [
    { icon: 'groups', heading: 'Community First', body: 'Open to all ages and fitness levels across Zambia.' },
    { icon: 'music_note', heading: 'Energized by Music & Rhythm', body: 'High-energy choreography set to uplifting music.' },
    { icon: 'accessibility', heading: 'Open to All Ages & Fitness Levels', body: 'No experience required — just come ready to move.' },
  ],
  registration: { heading: 'Register for Free Community Participation', subheading: 'Fill in this form to secure your spot for announced sessions.', note: 'Participation in Aerobics Mania is 100% Free — No Ticket Fees' },
  gallery: { heading: 'Photo & Video Highlights', subheading: 'Authentic moments of camaraderie, high energy, and community spirit captured live across Zambia.' },
}

const SECTIONS = [
  { key: 'hero', label: 'Hero Banner', icon: 'web_asset', num: '01' },
  { key: 'about', label: 'About The Movement', icon: 'info', num: '02' },
  { key: 'features', label: 'Key Features', icon: 'star', num: '03' },
  { key: 'registration', label: 'Registration Section', icon: 'how_to_reg', num: '04' },
  { key: 'gallery', label: 'Gallery Section', icon: 'photo_library', num: '05' },
] as const

export default function AerobicsPageEditor() {
  const [content, setContent] = useState<AerobicsPageContent>({ ...DEFAULT })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [openSection, setOpenSection] = useState<string>('hero')

  useEffect(() => {
    fetch('/api/page-content/aerobics')
      .then(r => r.json())
      .then(d => {
        if (d && typeof d === 'object' && Object.keys(d).length > 0) {
          setContent(prev => ({
            ...prev, ...d,
            features: d.features ?? prev.features,
          }))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const set = <S extends keyof AerobicsPageContent>(section: S, field: keyof AerobicsPageContent[S], value: unknown) =>
    setContent(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }))

  const setFeature = (i: number, field: keyof AerobicsPageContent['features'][0], value: string) =>
    setContent(prev => {
      const features = [...prev.features]
      features[i] = { ...features[i], [field]: value }
      return { ...prev, features }
    })

  const handleSave = async () => {
    setSaving(true); setError(''); setSaved(false)
    const res = await fetch('/api/page-content/aerobics', {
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
            <span className="text-primary font-bold">Aerobics Page Content</span>
          </nav>
          <h1 className="text-display-sm font-display-sm text-on-surface">Aerobics Mania Page</h1>
          <p className="text-body-md text-on-surface-variant mt-1">Edit static content on aerobics-mania.html — sessions are managed separately under Aerobics Mania.</p>
        </div>
        <div className="flex gap-2 items-center">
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
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Tagline (small text above heading)</label>
                      <input value={content.hero.tagline} onChange={e => set('hero', 'tagline', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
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
                    <ImageUpload label="Hero Banner Image" value={content.hero.banner_image_url} onChange={url => set('hero', 'banner_image_url', url)} />
                  </>
                )}

                {sec.key === 'about' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Section Heading</label>
                      <input value={content.about.heading} onChange={e => set('about', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Body Text</label>
                      <textarea value={content.about.body} onChange={e => set('about', 'body', e.target.value)} rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Founded Year</label>
                      <input value={content.about.founded_year} onChange={e => set('about', 'founded_year', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" placeholder="2013" />
                    </div>
                  </>
                )}

                {sec.key === 'features' && (
                  <div className="space-y-6">
                    {content.features.map((f, i) => (
                      <div key={i} className="bg-surface-container rounded-xl p-4 space-y-3">
                        <p className="text-label-md font-semibold text-primary">Feature {i + 1}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-label-sm text-on-surface-variant mb-1">Heading</label>
                            <input value={f.heading} onChange={e => setFeature(i, 'heading', e.target.value)}
                              className="w-full px-3 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                          </div>
                          <div>
                            <label className="block text-label-sm text-on-surface-variant mb-1">Icon (Material Symbol)</label>
                            <input value={f.icon} onChange={e => setFeature(i, 'icon', e.target.value)}
                              className="w-full px-3 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="e.g. groups, music_note" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-label-sm text-on-surface-variant mb-1">Description</label>
                          <textarea value={f.body} onChange={e => setFeature(i, 'body', e.target.value)} rows={2}
                            className="w-full px-3 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {sec.key === 'registration' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Section Heading</label>
                      <input value={content.registration.heading} onChange={e => set('registration', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Subheading</label>
                      <input value={content.registration.subheading} onChange={e => set('registration', 'subheading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Free Entry Note</label>
                      <input value={content.registration.note} onChange={e => set('registration', 'note', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                  </>
                )}

                {sec.key === 'gallery' && (
                  <>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Section Heading</label>
                      <input value={content.gallery.heading} onChange={e => set('gallery', 'heading', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">Subheading</label>
                      <textarea value={content.gallery.subheading} onChange={e => set('gallery', 'subheading', e.target.value)} rows={2}
                        className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                    </div>
                    <p className="text-body-sm text-on-surface-variant bg-surface-container rounded-xl p-3">
                      <span className="material-symbols-outlined text-[16px] align-middle mr-1">info</span>
                      Gallery images are managed in the <strong>Media Library</strong>. Tag images with <code className="bg-surface-container-high px-1 rounded">aerobics</code> to include them here.
                    </p>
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
