'use client'
import { useState, useEffect } from 'react'

interface Settings {
  site_name?: string
  site_tagline?: string
  contact_email?: string
  contact_phone?: string
  whatsapp?: string
  address?: string
  meta_title?: string
  meta_description?: string
  indexing_enabled?: boolean
  facebook_url?: string
  instagram_url?: string
  youtube_url?: string
  tiktok_url?: string
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(d => {
      setSettings(d || {})
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  function update(key: keyof Settings, value: string | boolean) {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  async function save() {
    setSaving(true)
    try {
      await fetch('/api/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) })
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch {}
    setSaving(false)
  }

  const tabs = [
    { key: 'general', label: 'General & Identity', icon: 'badge' },
    { key: 'contact', label: 'Contact Details & Channels', icon: 'verified' },
    { key: 'seo', label: 'Global SEO & Social', icon: 'travel_explore' },
    { key: 'system', label: 'System & Supabase', icon: 'dns' },
  ]

  return (
    <div className="px-6 lg:px-8 py-6 flex flex-col gap-6 max-w-[1440px]">
      {/* Breadcrumb + Header */}
      <div className="flex flex-col gap-1">
        <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm">
          <span>CMS Portal</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Administration</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold">Website Settings &amp; SEO</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pt-1">
          <div>
            <h1 className="text-headline-md font-semibold text-on-surface tracking-tight">Website Settings, Branding &amp; Global Configuration</h1>
            <p className="text-body-md text-on-surface-variant max-w-3xl mt-1">
              Control global identity, verified public contact information, metadata, social links, and live synchronization across the Defined Style Zambia digital ecosystem.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-10 px-4 rounded-full bg-surface-container-high text-on-surface text-label-lg flex items-center gap-2 hover:bg-surface-variant transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">history</span>
              <span>Revert to Live</span>
            </button>
            <a href="https://definedstylefitness.com" target="_blank" className="h-10 px-4 rounded-full bg-secondary-container text-on-secondary-fixed text-label-lg flex items-center gap-2 hover:bg-surface-container-highest transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              <span>Preview Live Site</span>
            </a>
            <button onClick={save} disabled={saving}
              className="h-10 px-5 rounded-full bg-primary text-on-primary text-label-lg flex items-center gap-2 hover:bg-primary-container transition-all shadow-md active:scale-95">
              <span className="material-symbols-outlined text-[18px]">{saved ? 'check' : 'cloud_done'}</span>
              <span>{saved ? 'Saved!' : saving ? 'Saving…' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Realtime Sync Banner */}
      <div className="rounded-xl bg-surface-container-high p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">sync</span>
          </div>
          <div>
            <span className="text-title-sm font-semibold text-on-surface block">Immediate Realtime Edge Sync Active</span>
            <span className="text-body-sm text-on-surface-variant">Changes committed here instantly update the public site header, footer, corporate portals, and OpenGraph crawler responses without rebuilding.</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-success text-label-sm font-semibold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Edge Cache TTL: 60s
          </span>
          <span className="text-label-sm text-outline">Last published 14m ago</span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 bg-surface-container-low p-1.5 rounded-2xl shadow-sm">
        {tabs.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-label-lg transition-all whitespace-nowrap ${
              activeTab === tab.key
                ? 'bg-surface-container-lowest text-primary font-bold shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
            }`}>
            <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT 8-COL */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* General & Identity */}
          {(activeTab === 'general' || activeTab === 'all') && (
            <section className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px]">corporate_fare</span>
                  <div>
                    <h2 className="text-title-lg font-semibold text-on-surface">Organization Identity &amp; Branding</h2>
                    <p className="text-body-sm text-on-surface-variant">The core nomenclature and visual symbols rendered across the Republic of Zambia.</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm font-semibold">Identity Core</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-md text-on-surface-variant font-medium">Organization Official Name</label>
                  <div className="relative">
                    <input type="text" value={settings.site_name || ''} onChange={e => update('site_name', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-body-md outline-none focus:bg-surface-container-highest transition-colors pr-10 shadow-inner" />
                    <span className="material-symbols-outlined absolute right-3 top-3 text-[18px] text-primary">verified</span>
                  </div>
                  <span className="text-label-sm text-outline">Registered Zambian sports club and wellness institution.</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-md text-on-surface-variant font-medium">Brand Slogan &amp; Primary Mantra</label>
                  <input type="text" value={settings.site_tagline || ''} onChange={e => update('site_tagline', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-body-md outline-none focus:bg-surface-container-highest transition-colors shadow-inner" />
                  <span className="text-label-sm text-outline">Featured under header logos and email dispatch footers.</span>
                </div>
              </div>

              {/* Brand Asset Cards */}
              <div className="flex flex-col gap-4">
                <span className="text-title-sm text-on-surface font-medium">Global Brand Assets &amp; Emblems</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Primary Portal Mark', desc: '512x180 PNG • Transparent', name: 'DSF Logo@4x.png', icon: 'fitness_center', iconBg: 'bg-primary-container text-on-primary' },
                    { label: 'Aerobics Mania Sub-Brand', desc: '480x480 PNG • Sub-Brand badge', name: 'Asset 15@4x.png', icon: 'sports_gymnastics', iconBg: 'bg-tertiary-container text-on-tertiary-container' },
                    { label: 'Browser Favicon', desc: '32x32 / 64x64 multi-layer ICO', name: 'favicon-dsf-32x32.ico', icon: 'tab', iconBg: 'bg-secondary-container text-on-secondary-fixed' },
                  ].map((asset, i) => (
                    <div key={i} className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between gap-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-label-sm font-bold uppercase tracking-wider text-outline">{asset.label}</span>
                        <span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
                      </div>
                      <div className="h-28 rounded-lg bg-surface-container-lowest flex items-center justify-center shadow-inner">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${asset.iconBg}`}>
                          <span className="material-symbols-outlined text-[28px]">{asset.icon}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-label-md font-semibold text-on-surface truncate">{asset.name}</p>
                        <p className="text-label-sm text-outline">{asset.desc}</p>
                      </div>
                      <div className="flex items-center gap-1 pt-1">
                        <button className="flex-1 py-1.5 px-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-variant text-label-sm font-semibold transition-colors flex items-center justify-center gap-1">
                          <span className="material-symbols-outlined text-[16px]">upload_file</span> Replace
                        </button>
                        <button className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container transition-colors">
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Contact Details */}
          {(activeTab === 'contact') && (
            <section className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px]">contact_support</span>
                  <div>
                    <h2 className="text-title-lg font-semibold text-on-surface">Official Public Contact &amp; Dispatch Desk</h2>
                    <p className="text-body-sm text-on-surface-variant">The definitive source-of-truth for member registrations, corporate enquiries, and marathon hotlines.</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-success text-on-primary text-label-sm font-semibold">
                  <span className="material-symbols-outlined text-[14px]">shield</span> Realtime Feed
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-label-md text-on-surface-variant font-medium">Primary Public Enquiries Email</label>
                    <span className="text-label-sm text-success font-semibold flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[14px]">verified</span> Verified MX
                    </span>
                  </div>
                  <div className="flex items-center px-4 py-2.5 rounded-xl bg-surface-container-low shadow-inner">
                    <span className="material-symbols-outlined text-[20px] text-outline mr-2">mail</span>
                    <input type="email" value={settings.contact_email || ''} onChange={e => update('contact_email', e.target.value)}
                      className="w-full bg-transparent border-none outline-none text-body-md text-on-surface" />
                  </div>
                  <span className="text-label-sm text-outline">Inbound enquiries forward to Super Admin and Executive Desks.</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-label-md text-on-surface-variant font-medium">Official Voice Helpline (Switchboard)</label>
                    <span className="text-label-sm text-primary font-medium">Zambia (+260)</span>
                  </div>
                  <div className="flex items-center px-4 py-2.5 rounded-xl bg-surface-container-low shadow-inner">
                    <span className="material-symbols-outlined text-[20px] text-outline mr-2">call</span>
                    <input type="text" value={settings.contact_phone || ''} onChange={e => update('contact_phone', e.target.value)}
                      placeholder="+260 XX XXX XXXX" className="w-full bg-transparent border-none outline-none text-body-md text-on-surface" />
                  </div>
                  <span className="text-label-sm text-outline">Operates 06:00 - 19:00 CAT for public event callers.</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-label-md text-on-surface-variant font-medium">WhatsApp Business Desk Link</label>
                    <span className="text-label-sm text-success font-medium">Instant Chat Direct</span>
                  </div>
                  <div className="flex items-center px-4 py-2.5 rounded-xl bg-surface-container-low shadow-inner">
                    <span className="material-symbols-outlined text-[20px] text-success mr-2">chat</span>
                    <input type="text" value={settings.whatsapp || ''} onChange={e => update('whatsapp', e.target.value)}
                      placeholder="+260 96 XXX XXXX" className="w-full bg-transparent border-none outline-none text-body-md text-on-surface" />
                  </div>
                  <span className="text-label-sm text-outline">Generates automated wa.me/ direct tap buttons across mobile site views.</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-md text-on-surface-variant font-medium">Headquarters &amp; Operating Territory</label>
                  <div className="flex items-center px-4 py-2.5 rounded-xl bg-surface-container-low shadow-inner">
                    <span className="material-symbols-outlined text-[20px] text-outline mr-2">pin_drop</span>
                    <input type="text" value={settings.address || ''} onChange={e => update('address', e.target.value)}
                      className="w-full bg-transparent border-none outline-none text-body-md text-on-surface" />
                  </div>
                  <span className="text-label-sm text-outline">Appears in footer microdata schema and legal address sections.</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-start gap-3">
                <span className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5">info</span>
                <div>
                  <span className="text-title-sm font-semibold block">Zero-Code Multi-Surface Propagation</span>
                  <p className="text-body-sm opacity-90 mt-0.5">Changes made here immediately synchronize to the public Contact Us page, Header, Floating WhatsApp button, and Footer without modifying code or re-deploying templates.</p>
                </div>
              </div>
            </section>
          )}

          {/* Global SEO */}
          {(activeTab === 'seo') && (
            <section className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px] shrink-0 mt-0.5">search</span>
                  <div>
                    <h2 className="text-title-lg font-semibold text-on-surface">Global SEO &amp; Social Graph Engine</h2>
                    <p className="text-body-sm text-on-surface-variant">Default fallback meta tags for search engines and rich preview cards on WhatsApp, LinkedIn &amp; Facebook.</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface text-label-sm font-semibold self-start sm:self-auto shrink-0">Lighthouse 98/100</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-x-2">
                  <label className="text-label-md text-on-surface-variant font-medium">Default Meta Title Template</label>
                  <span className="text-label-sm text-outline shrink-0">{(settings.meta_title || '').length} / 70 optimal characters</span>
                </div>
                <input type="text" value={settings.meta_title || ''} onChange={e => update('meta_title', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-body-md outline-none focus:bg-surface-container-highest transition-colors shadow-inner font-medium" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-x-2">
                  <label className="text-label-md text-on-surface-variant font-medium">Default Meta Description</label>
                  <span className="text-label-sm text-outline shrink-0">{(settings.meta_description || '').length} / 160 optimal characters</span>
                </div>
                <textarea rows={3} value={settings.meta_description || ''} onChange={e => update('meta_description', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface text-body-md outline-none focus:bg-surface-container-highest transition-colors shadow-inner resize-none" />
              </div>

              {/* OG Preview Card */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-label-md text-on-surface-variant font-medium">Global OpenGraph &amp; Twitter Card Preview (1200 x 630 px)</span>
                  <span className="text-label-sm text-primary font-medium cursor-pointer hover:underline shrink-0">Download Current Asset</span>
                </div>
                <div className="relative w-full rounded-2xl overflow-hidden bg-surface-container-highest shadow-md">
                  <div className="w-full h-64 bg-gradient-to-br from-primary to-primary-container flex flex-col justify-end p-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/30 to-transparent" />
                    <div className="relative z-10 flex flex-col gap-1 text-surface-container-lowest">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-label-sm font-bold uppercase">DefinedStyle.co.zm</span>
                        <span className="text-label-sm opacity-80">• Lusaka Marathon 2025</span>
                      </div>
                      <h3 className="text-title-lg font-bold leading-tight">{settings.meta_title || 'Defined Style Health & Fitness Zambia'}</h3>
                      <p className="text-body-sm opacity-90 line-clamp-2">{settings.meta_description || 'Official platform for Defined Style Health & Fitness Zambia.'}</p>
                    </div>
                    <div className="absolute top-4 right-4 z-10">
                      <button className="px-4 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface text-label-sm font-semibold hover:bg-surface-container-lowest transition-all shadow-md flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">photo_camera</span>
                        <span>Upload 1200x630</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Crawler Toggle */}
              <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between gap-4">
                <div>
                  <span className="text-title-sm font-semibold text-on-surface block">Allow Search Engine Indexing (robots.txt: Index, Follow)</span>
                  <span className="text-body-sm text-on-surface-variant">When enabled, Google, Bing, and DuckDuckGo crawl and rank all published wellness news, event registration schedules, and training packages.</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input type="checkbox" checked={settings.indexing_enabled !== false}
                    onChange={e => update('indexing_enabled', e.target.checked)} className="sr-only peer" />
                  <div className="w-14 h-8 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-surface-variant after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>
            </section>
          )}

          {/* System & Supabase */}
          {(activeTab === 'system') && (
            <section className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[24px]">dns</span>
                <div>
                  <h2 className="text-title-lg font-semibold text-on-surface">System Configuration &amp; Infrastructure</h2>
                  <p className="text-body-sm text-on-surface-variant">Database connectivity, edge caching telemetry, and deployment environment status.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Database Engine', value: 'PostgreSQL v15 (Neon)' },
                  { label: 'Active Project', value: 'shy-salad-99817620' },
                  { label: 'SSL Encryption', value: 'TLS 1.3 Strict' },
                  { label: 'Edge Latency', value: '12ms avg' },
                  { label: 'Edge CDN', value: 'Vercel Edge Network' },
                  { label: 'Framework', value: 'Next.js 14 App Router' },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                    <span className="text-label-sm text-outline uppercase font-semibold tracking-wider">{row.label}</span>
                    <span className="text-label-md font-mono text-on-surface font-medium">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <span className="text-title-sm font-semibold text-on-surface">Compliance &amp; Health Checks</span>
                {[
                  'Zambian ZICTA Web Standards Compliant',
                  'Sitemap XML Auto-Generated Daily',
                  'HTTPS HSTS 365-Day Preload Active',
                  'Corporate Wellness SLA: 99.98%',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 py-1">
                    <span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
                    <span className="text-body-sm text-on-surface">{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* RIGHT 4-COL */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* Supabase / DB Card */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">database</span>
                <span className="text-title-md font-semibold text-on-surface">Neon Cloud Stack</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-label-sm font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success" /> Online
              </span>
            </div>
            <div className="flex flex-col gap-2 p-3 rounded-xl bg-surface-container-low">
              {[
                { key: 'PostgreSQL Engine', val: 'v15.2 (Lusaka Multi-AZ)' },
                { key: 'Active Project ID', val: 'shy-salad-99817620', bold: true },
                { key: 'SSL Encryption', val: 'TLS 1.3 Strict', green: true },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-label-sm text-outline uppercase font-semibold">{row.key}</span>
                  <span className={`text-label-md font-mono font-medium ${row.bold ? 'text-primary font-bold' : row.green ? 'text-success flex items-center gap-1' : 'text-on-surface'}`}>
                    {row.green && <span className="material-symbols-outlined text-[14px]">lock</span>}
                    {row.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Storage Ring */}
            <div className="flex flex-col gap-2 p-3 rounded-xl bg-surface-container-low">
              <div className="flex items-center justify-between">
                <span className="text-title-sm font-semibold text-on-surface">Media Storage Bucket</span>
                <span className="text-label-sm font-mono text-on-surface-variant">1.8 GB / 10 GB</span>
              </div>
              <div className="flex items-center gap-4 my-1">
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-surface-container-highest" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5" />
                    <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="18, 100" strokeLinecap="round" strokeWidth="3.5" />
                  </svg>
                  <span className="absolute text-label-md font-bold text-on-surface">18%</span>
                </div>
                <div>
                  <span className="text-label-md font-semibold text-on-surface block">dsf-media-assets</span>
                  <span className="text-label-sm text-outline">Optimized WebP, Hero Stills &amp; Marathons Press Kits.</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <button className="text-label-sm text-primary font-bold hover:underline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">tune</span> Manage Buckets
                </button>
                <span className="text-label-sm text-outline">8.2 GB remaining</span>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-surface-container flex items-center justify-between text-outline">
              <span className="text-label-sm">GraphQL Edge Gateway</span>
              <span className="text-label-sm text-success font-semibold">12ms Latency</span>
            </div>
          </div>

          {/* Social Channels */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">share</span>
                <span className="text-title-md font-semibold text-on-surface">Connected Social Channels</span>
              </div>
              <button className="p-1 rounded-full text-primary hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-[18px]">add_circle</span>
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Facebook Page', handle: '@definedstylefitness', abbr: 'f', bg: 'bg-primary text-on-primary' },
                { label: 'Instagram Account', handle: '@definedstylezm', abbr: 'ig', bg: 'bg-tertiary text-on-tertiary' },
                { label: 'YouTube Broadcast', handle: 'Defined Style Fitness TV', abbr: 'yt', bg: 'bg-error text-on-error' },
                { label: 'TikTok Aerobics', handle: '@aerobicsmaniazambia', abbr: 'tt', bg: 'bg-inverse-surface text-inverse-on-surface' },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-surface-container-low">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-title-sm ${s.bg}`}>{s.abbr}</div>
                    <div>
                      <span className="text-label-md font-semibold text-on-surface block">{s.label}</span>
                      <span className="text-label-sm text-outline">{s.handle}</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-success text-[18px]">verified</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Checks */}
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-2">
            <span className="text-title-sm font-semibold text-on-surface">Compliance &amp; Health Checks</span>
            {[
              'Zambian ZICTA Web Standards Compliant',
              'Sitemap XML Auto-Generated Daily',
              'HTTPS HSTS 365-Day Preload Active',
              'Corporate Wellness SLA: 99.98%',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 py-1.5">
                <span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
                <span className="text-body-sm text-on-surface">{item}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
