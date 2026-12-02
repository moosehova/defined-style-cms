'use client'
import { useState, useEffect } from 'react'
import ImageUpload from '../components/ImageUpload'

interface HomepageContent {
  hero: {
    heading: string; subheading: string
    btn_primary_label: string; btn_primary_url: string
    btn_secondary_label: string; btn_secondary_url: string
    stat1_value: string; stat1_label: string
    stat2_value: string; stat2_label: string
    stat3_value: string; stat3_label: string
    stat4_value: string; stat4_label: string
  }
  disciplines: { heading: string; subheading: string }
  spotlight: { heading: string; subheading: string; cta_label: string; cta_url: string; image_url: string }
  founder: { heading: string; name: string; bio: string; image_url: string }
  cta: { heading: string; subheading: string; btn_label: string; btn_url: string }
  partners: { heading: string; show_ticker: boolean }
}

const DEFAULT: HomepageContent = {
  hero: { heading: 'BUILDING A HEALTHIER, FITTER AND MORE ACTIVE ZAMBIA.', subheading: '', btn_primary_label: 'Join the Movement', btn_primary_url: '/programmes', btn_secondary_label: 'Our Story', btn_secondary_url: '/about', stat1_value: '5000+', stat1_label: 'Community Members', stat2_value: '12', stat2_label: 'Programmes', stat3_value: '6+', stat3_label: 'Years Active', stat4_value: '10K+', stat4_label: 'Registrations' },
  disciplines: { heading: 'Our Disciplines', subheading: 'From high-energy aerobics to corporate wellness and endurance running.' },
  spotlight: { heading: 'Aerobics Mania', subheading: '', cta_label: 'Register Free', cta_url: '/aerobics', image_url: '' },
  founder: { heading: 'Meet the Founder', name: '', bio: '', image_url: '' },
  cta: { heading: 'Ready to Start Your Fitness Journey?', subheading: '', btn_label: 'Get Started Today', btn_url: '/contact' },
  partners: { heading: 'Our Partners & Sponsors', show_ticker: true },
}

const SECTIONS = [
  { key: 'hero', label: 'Hero & Impact Stats', icon: 'star', num: '01' },
  { key: 'disciplines', label: 'Disciplines Section', icon: 'sports', num: '02' },
  { key: 'spotlight', label: 'Aerobics Spotlight', icon: 'fitness_center', num: '03' },
  { key: 'founder', label: 'Founder Story', icon: 'person', num: '04' },
  { key: 'cta', label: 'Bottom Call to Action', icon: 'campaign', num: '05' },
  { key: 'partners', label: 'Partners Ticker', icon: 'handshake', num: '06' },
] as const

export default function HomepagePage() {
  const [content, setContent] = useState<HomepageContent>({ ...DEFAULT })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [openSection, setOpenSection] = useState<string>('hero')

  useEffect(() => {
    fetch('/api/homepage')
      .then(r => r.json())
      .then(d => {
        if (d && typeof d === 'object') {
          setContent(prev => ({ ...prev, ...d }))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const set = <S extends keyof HomepageContent>(section: S, field: keyof HomepageContent[S], value: unknown) =>
    setContent(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }))

  const handleSave = async () => {
    setSaving(true); setError(''); setSaved(false)
    const res = await fetch('/api/homepage', {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(content),
    })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  if (loading) return (
    <div className="p-8 flex items-center gap-3 text-on-surface-variant">
      <span className="material-symbols-outlined animate-spin text-[24px]">progress_activity</span>
      Loading homepage content…
    </div>
  )

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-display-sm font-display-sm text-on-surface">Homepage Manager</h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />Live
            </span>
          </div>
          <p className="text-body-md text-on-surface-variant">Edit each section of the main landing page. Publish to push changes live.</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a href="https://definedstylefitness.com" target="_blank" rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline text-on-surface font-medium text-label-lg hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined text-[18px]">visibility</span>
            Preview
          </a>
          <button onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 disabled:opacity-60 transition-colors">
            <span className="material-symbols-outlined text-[20px]">{saving ? 'progress_activity' : 'rocket_launch'}</span>
            {saving ? 'Saving…' : 'Publish to Live Site'}
          </button>
        </div>
      </div>

      {saved && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-primary-fixed text-primary flex items-center gap-2 text-body-sm font-medium">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          Homepage content saved. Changes will appear on the live site shortly.
        </div>
      )}
      {error && <p className="mb-4 text-error text-body-sm bg-error-container rounded-xl px-4 py-3">{error}</p>}

      {/* Quick nav pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
        {SECTIONS.map(s => (
          <button key={s.key} onClick={() => setOpenSection(s.key)}
            className={`px-4 py-1.5 rounded-full text-label-md whitespace-nowrap transition-colors shrink-0 ${openSection === s.key ? 'bg-primary text-on-primary font-semibold' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}>
            {s.num}. {s.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {SECTIONS.map(s => (
          <div key={s.key} className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenSection(openSection === s.key ? '' : s.key)}
              className="w-full flex items-center justify-between px-6 py-5 hover:bg-surface-container/50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm font-bold text-sm">{s.num}</span>
                <div className="text-left">
                  <p className="text-title-sm font-semibold text-on-surface">{s.label}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant transition-transform" style={{ transform: openSection === s.key ? 'rotate(180deg)' : 'none' }}>expand_more</span>
            </button>

            {openSection === s.key && (
              <div className="px-6 pb-6 space-y-4 border-t border-outline-variant/30 pt-5">

                {s.key === 'hero' && (
                  <>
                    <Field label="Main Heading" value={content.hero.heading} onChange={v => set('hero', 'heading', v)} large />
                    <Field label="Subtitle / Narrative" value={content.hero.subheading} onChange={v => set('hero', 'subheading', v)} textarea />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Primary Button Label" value={content.hero.btn_primary_label} onChange={v => set('hero', 'btn_primary_label', v)} />
                      <Field label="Primary Button URL" value={content.hero.btn_primary_url} onChange={v => set('hero', 'btn_primary_url', v)} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Secondary Button Label" value={content.hero.btn_secondary_label} onChange={v => set('hero', 'btn_secondary_label', v)} />
                      <Field label="Secondary Button URL" value={content.hero.btn_secondary_url} onChange={v => set('hero', 'btn_secondary_url', v)} />
                    </div>
                    <p className="text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider">Impact Statistics</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Stat 1 Value" value={content.hero.stat1_value} onChange={v => set('hero', 'stat1_value', v)} placeholder="e.g. 5000+" />
                      <Field label="Stat 1 Label" value={content.hero.stat1_label} onChange={v => set('hero', 'stat1_label', v)} placeholder="e.g. Community Members" />
                      <Field label="Stat 2 Value" value={content.hero.stat2_value} onChange={v => set('hero', 'stat2_value', v)} />
                      <Field label="Stat 2 Label" value={content.hero.stat2_label} onChange={v => set('hero', 'stat2_label', v)} />
                      <Field label="Stat 3 Value" value={content.hero.stat3_value} onChange={v => set('hero', 'stat3_value', v)} />
                      <Field label="Stat 3 Label" value={content.hero.stat3_label} onChange={v => set('hero', 'stat3_label', v)} />
                      <Field label="Stat 4 Value" value={content.hero.stat4_value} onChange={v => set('hero', 'stat4_value', v)} />
                      <Field label="Stat 4 Label" value={content.hero.stat4_label} onChange={v => set('hero', 'stat4_label', v)} />
                    </div>
                  </>
                )}

                {s.key === 'disciplines' && (
                  <>
                    <Field label="Section Heading" value={content.disciplines.heading} onChange={v => set('disciplines', 'heading', v)} />
                    <Field label="Section Subheading" value={content.disciplines.subheading} onChange={v => set('disciplines', 'subheading', v)} textarea />
                  </>
                )}

                {s.key === 'spotlight' && (
                  <>
                    <Field label="Spotlight Heading" value={content.spotlight.heading} onChange={v => set('spotlight', 'heading', v)} />
                    <Field label="Spotlight Subheading" value={content.spotlight.subheading} onChange={v => set('spotlight', 'subheading', v)} textarea />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="CTA Button Label" value={content.spotlight.cta_label} onChange={v => set('spotlight', 'cta_label', v)} />
                      <Field label="CTA Button URL" value={content.spotlight.cta_url} onChange={v => set('spotlight', 'cta_url', v)} />
                    </div>
                    <ImageUpload label="Spotlight Image" value={content.spotlight.image_url} onChange={v => set('spotlight', 'image_url', v)} />
                  </>
                )}

                {s.key === 'founder' && (
                  <>
                    <Field label="Section Heading" value={content.founder.heading} onChange={v => set('founder', 'heading', v)} />
                    <Field label="Founder Name" value={content.founder.name} onChange={v => set('founder', 'name', v)} />
                    <Field label="Founder Bio" value={content.founder.bio} onChange={v => set('founder', 'bio', v)} textarea />
                    <ImageUpload label="Founder Photo" value={content.founder.image_url} onChange={v => set('founder', 'image_url', v)} />
                  </>
                )}

                {s.key === 'cta' && (
                  <>
                    <Field label="CTA Heading" value={content.cta.heading} onChange={v => set('cta', 'heading', v)} />
                    <Field label="CTA Subheading" value={content.cta.subheading} onChange={v => set('cta', 'subheading', v)} textarea />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Button Label" value={content.cta.btn_label} onChange={v => set('cta', 'btn_label', v)} />
                      <Field label="Button URL" value={content.cta.btn_url} onChange={v => set('cta', 'btn_url', v)} />
                    </div>
                  </>
                )}

                {s.key === 'partners' && (
                  <>
                    <Field label="Section Heading" value={content.partners.heading} onChange={v => set('partners', 'heading', v)} />
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={content.partners.show_ticker} onChange={e => set('partners', 'show_ticker', e.target.checked)} className="w-5 h-5 rounded accent-primary" />
                      <span className="text-body-md text-on-surface">Show partner logo ticker / marquee</span>
                    </label>
                    <p className="text-body-sm text-on-surface-variant">Partner logos are managed in the <a href="/admin/partners" className="text-primary underline">Partners & Sponsors</a> section.</p>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary font-semibold text-label-lg hover:bg-primary/90 disabled:opacity-60 transition-colors">
          <span className="material-symbols-outlined text-[20px]">{saving ? 'progress_activity' : 'rocket_launch'}</span>
          {saving ? 'Saving…' : 'Publish to Live Site'}
        </button>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, textarea, large }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; textarea?: boolean; large?: boolean
}) {
  const cls = `w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary ${large ? 'text-body-lg' : 'text-body-md'}`
  return (
    <div>
      <label className="block text-label-md font-semibold text-on-surface mb-1.5">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} className={cls + ' resize-none'} placeholder={placeholder} />
      ) : (
        <input value={value} onChange={e => onChange(e.target.value)} className={cls} placeholder={placeholder} />
      )}
    </div>
  )
}
