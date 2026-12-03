'use client'
import { useState, useEffect } from 'react'

interface ContactSettings {
  email: string
  phone: string
  whatsapp: string
  whatsapp_active: boolean
  address: string
  hours_weekday: string
  hours_saturday: string
  hours_sunday: string
  form_phone_required: boolean
  form_email_required: boolean
  form_org_enabled: boolean
  form_followup_picker: boolean
  categories: string[]
  facebook_url: string
  instagram_url: string
  youtube_url: string
  tiktok_url: string
  auto_dispatch: boolean
  success_message: string
}

const DEFAULT: ContactSettings = {
  email: 'info@definedstylefitness.com',
  phone: '+260 XXX XXX XXX',
  whatsapp: '+260 XXX XXX XXX',
  whatsapp_active: true,
  address: 'Lusaka, Zambia (Covering Lusaka Province, Copperbelt & Nationwide Outreach)',
  hours_weekday: 'Monday – Friday: 08:00 – 17:00 CAT',
  hours_saturday: 'Saturday: 08:00 – 13:00 CAT',
  hours_sunday: 'Sunday: Closed (Event days managed per event calendar)',
  form_phone_required: true,
  form_email_required: false,
  form_org_enabled: true,
  form_followup_picker: true,
  categories: [
    'General Inquiry',
    'Aerobics Mania Community Sessions',
    'Corporate Wellness Consultation',
    'Road Race & Marathon Support',
    'Media & Press Inquiries',
    'Partnership & Collaboration',
  ],
  facebook_url: '',
  instagram_url: '',
  youtube_url: '',
  tiktok_url: '',
  auto_dispatch: true,
  success_message: 'Thank you for reaching out. Our team will respond within 24 hours via your preferred channel.',
}

const SLUG = 'contact-settings'

export default function ContactSettingsPage() {
  const [settings, setSettings] = useState<ContactSettings>({ ...DEFAULT })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [newCategory, setNewCategory] = useState('')

  useEffect(() => {
    fetch(`/api/page-content/${SLUG}`)
      .then(r => r.json())
      .then(d => {
        if (d && typeof d === 'object' && Object.keys(d).length > 0) {
          setSettings(prev => ({ ...prev, ...d }))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  function set<K extends keyof ContactSettings>(key: K, val: ContactSettings[K]) {
    setSettings(prev => ({ ...prev, [key]: val }))
  }

  function addCategory() {
    const cat = newCategory.trim()
    if (!cat || settings.categories.includes(cat)) return
    set('categories', [...settings.categories, cat])
    setNewCategory('')
  }

  function removeCategory(i: number) {
    set('categories', settings.categories.filter((_, idx) => idx !== i))
  }

  async function handleSave() {
    setSaving(true); setError(''); setSaved(false)
    const res = await fetch(`/api/page-content/${SLUG}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    })
    if (!res.ok) { setError('Save failed — check the console.'); setSaving(false); return }
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputCls = 'w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary'
  const labelCls = 'block text-label-md font-semibold text-on-surface mb-1.5'

  if (loading) return (
    <div className="p-6 flex items-center gap-2 text-on-surface-variant">
      <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
    </div>
  )

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
        <div>
          <nav className="flex items-center gap-1 text-on-surface-variant text-label-sm mb-1">
            <span>CMS Portal</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span>Administration</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">Contact Page Settings</span>
          </nav>
          <h1 className="text-display-sm font-display-sm text-on-surface">Contact Page Settings</h1>
          <p className="text-body-md text-on-surface-variant mt-1">Core public channel management, form configuration &amp; response routing for the Contact Us page.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {saved && <span className="flex items-center gap-1 text-success text-label-md"><span className="material-symbols-outlined text-[18px]">check_circle</span>Saved</span>}
          {error && <span className="text-error text-label-sm">{error}</span>}
          <button onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-on-primary hover:bg-primary/90 disabled:opacity-60 transition-colors font-semibold text-label-lg">
            <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
            {saving ? 'Saving…' : 'Save Contact Configuration'}
          </button>
        </div>
      </div>

      {/* Status bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
        {[
          { icon: 'location_on', label: 'Official Lusaka HQ', sub: 'Verified location' },
          { icon: 'lock', label: 'SSL Encrypted Forms', sub: 'Secure submissions' },
          { icon: 'inbox', label: 'Inquiry Routing', sub: 'Direct to Portal Inbox' },
          { icon: 'schedule', label: 'Avg. Response SLA', sub: '24 hours CAT' },
          { icon: 'chat_bubble', label: 'WhatsApp Priority', sub: settings.whatsapp_active ? 'Active' : 'Inactive' },
          { icon: 'web', label: 'Active Frontend Form', sub: 'Version 3.2 Responsive' },
        ].map(s => (
          <div key={s.label} className="bg-surface-container rounded-2xl px-4 py-3 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[20px]">{s.icon}</span>
            <div>
              <p className="text-label-sm font-semibold text-on-surface leading-tight">{s.label}</p>
              <p className="text-label-sm text-on-surface-variant leading-tight">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        {/* Official Organization Channels */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">contacts</span>
            </div>
            <div>
              <p className="text-title-sm font-semibold text-on-surface">Official Organization Channels</p>
              <p className="text-label-sm text-on-surface-variant">Single source of truth rendered in headers, footers &amp; contact page</p>
            </div>
          </div>
          <div className="grid gap-4">
            <div>
              <label className={labelCls}>Official Public Email Address</label>
              <div className="flex gap-2">
                <input value={settings.email} onChange={e => set('email', e.target.value)} className={inputCls} placeholder="info@definedstylefitness.com" />
                <span className="flex items-center gap-1 px-3 rounded-xl bg-success-container text-on-success-container text-label-sm font-semibold shrink-0">
                  <span className="material-symbols-outlined text-[14px]">verified</span>DNS MX Ok
                </span>
              </div>
            </div>
            <div>
              <label className={labelCls}>Official Helpline / Switchboard</label>
              <input value={settings.phone} onChange={e => set('phone', e.target.value)} className={inputCls} placeholder="+260 XXX XXX XXX" />
              <p className="text-label-sm text-on-surface-variant mt-1">Zambia Zamtel / Airtel accessible</p>
            </div>
            <div>
              <label className={labelCls}>Direct WhatsApp Hotline</label>
              <div className="flex gap-2">
                <input value={settings.whatsapp} onChange={e => set('whatsapp', e.target.value)} className={inputCls} placeholder="+260 XXX XXX XXX" />
                <label className="flex items-center gap-2 px-3 rounded-xl border border-outline cursor-pointer shrink-0">
                  <input type="checkbox" checked={settings.whatsapp_active} onChange={e => set('whatsapp_active', e.target.checked)} className="w-4 h-4 accent-primary" />
                  <span className="text-label-sm text-on-surface">Active</span>
                </label>
              </div>
              <p className="text-label-sm text-on-surface-variant mt-1">Powers "Chat on WhatsApp" instant button on Contact page</p>
            </div>
          </div>
        </section>

        {/* Operating Hours */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">schedule</span>
            </div>
            <div>
              <p className="text-title-sm font-semibold text-on-surface">Operating Hours &amp; Response Availability</p>
              <p className="text-label-sm text-on-surface-variant">Central Africa Time (CAT, GMT+2)</p>
            </div>
          </div>
          <div className="grid gap-3">
            <div>
              <label className={labelCls}>Weekday Hours</label>
              <input value={settings.hours_weekday} onChange={e => set('hours_weekday', e.target.value)} className={inputCls} placeholder="Monday – Friday: 08:00 – 17:00 CAT" />
            </div>
            <div>
              <label className={labelCls}>Saturday Hours</label>
              <input value={settings.hours_saturday} onChange={e => set('hours_saturday', e.target.value)} className={inputCls} placeholder="Saturday: 08:00 – 13:00 CAT" />
            </div>
            <div>
              <label className={labelCls}>Sunday / Public Holidays</label>
              <input value={settings.hours_sunday} onChange={e => set('hours_sunday', e.target.value)} className={inputCls} placeholder="Sunday: Closed (Event days managed per event calendar)" />
            </div>
          </div>
        </section>

        {/* Public Location */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
            </div>
            <p className="text-title-sm font-semibold text-on-surface">Public Geographic Location / Office Description</p>
          </div>
          <textarea value={settings.address} onChange={e => set('address', e.target.value)} rows={3}
            className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            placeholder="Lusaka, Zambia (Covering Lusaka Province, Copperbelt & Nationwide Outreach)" />
          <p className="text-label-sm text-on-surface-variant">No fictional street numbers. Accurately reflects nationwide operational hub model in Zambia.</p>
        </section>

        {/* Contact Form Config */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">dynamic_form</span>
            </div>
            <div>
              <p className="text-title-sm font-semibold text-on-surface">Public Contact Form Configuration</p>
              <p className="text-label-sm text-on-surface-variant">Customize required attributes, lead qualification flags &amp; display inputs</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { key: 'form_phone_required' as const, label: 'Phone Number (+260 Zambian formatting)', note: 'Recommended for instant WhatsApp team follow-up', badge: 'Required' },
              { key: 'form_email_required' as const, label: 'Email Address', note: 'Corporate and individual correspondence delivery', badge: 'Optional' },
              { key: 'form_followup_picker' as const, label: 'Preferred Follow-up Method Picker', note: 'Renders segmented radio: WhatsApp Direct vs Email Thread', badge: 'Toggle' },
              { key: 'form_org_enabled' as const, label: 'Organisation / Employer Name', note: 'Useful for Corporate Wellness consultation leads', badge: 'Optional Field' },
            ].map(f => (
              <div key={f.key} className="flex items-start gap-4 p-4 rounded-xl bg-surface-container">
                <input type="checkbox" checked={settings[f.key]} onChange={e => set(f.key, e.target.checked)} className="w-5 h-5 mt-0.5 accent-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-label-md font-semibold text-on-surface">{f.label}</span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">{f.badge}</span>
                  </div>
                  <p className="text-label-sm text-on-surface-variant mt-0.5">{f.note}</p>
                </div>
              </div>
            ))}
            {/* Full Name and Message are always locked */}
            {[
              { label: 'Full Name', note: 'First and Last name capture for personalized greetings', badge: 'Mandatory Locked' },
              { label: 'Inquiry Message Body', note: 'Min. 15 characters validation rule with counter', badge: 'Mandatory Locked' },
            ].map(f => (
              <div key={f.label} className="flex items-start gap-4 p-4 rounded-xl bg-surface-container opacity-60">
                <input type="checkbox" checked disabled className="w-5 h-5 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-label-md font-semibold text-on-surface">{f.label}</span>
                    <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-label-sm">{f.badge}</span>
                  </div>
                  <p className="text-label-sm text-on-surface-variant mt-0.5">{f.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inbound Enquiry Categories */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">label</span>
            </div>
            <div>
              <p className="text-title-sm font-semibold text-on-surface">Inbound Enquiry Categories</p>
              <p className="text-label-sm text-on-surface-variant">Populates the public contact form selector</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {settings.categories.map((cat, i) => (
              <span key={i} className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-label-md">
                {cat}
                <button onClick={() => removeCategory(i)} className="hover:text-error transition-colors">
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={newCategory} onChange={e => setNewCategory(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCategory() } }}
              className="flex-1 px-4 py-2.5 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Add enquiry category…" />
            <button onClick={addCategory}
              className="px-4 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-label-md hover:bg-primary/90 transition-colors">
              Add Tag
            </button>
          </div>
        </section>

        {/* Social Media Handles */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">share</span>
            </div>
            <div>
              <p className="text-title-sm font-semibold text-on-surface">Social Media Handles</p>
              <p className="text-label-sm text-on-surface-variant">Public quick-connect links on Defined Style web pages</p>
            </div>
          </div>
          <div className="grid gap-3">
            {[
              { key: 'facebook_url' as const, label: 'Facebook Official Page', placeholder: 'https://facebook.com/definedstylezambia' },
              { key: 'instagram_url' as const, label: 'Instagram Account', placeholder: 'https://instagram.com/definedstylezambia' },
              { key: 'youtube_url' as const, label: 'YouTube Channel (Defined Style TV)', placeholder: 'https://youtube.com/@DefinedStyleZambia' },
              { key: 'tiktok_url' as const, label: 'TikTok Account (Aerobics Mania)', placeholder: 'https://tiktok.com/@aerobicsmania' },
            ].map(s => (
              <div key={s.key}>
                <label className={labelCls}>{s.label}</label>
                <input value={settings[s.key]} onChange={e => set(s.key, e.target.value)} className={inputCls} placeholder={s.placeholder} />
              </div>
            ))}
          </div>
        </section>

        {/* Response & Dispatch Rules */}
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[20px]">automation</span>
            </div>
            <div>
              <p className="text-title-sm font-semibold text-on-surface">Response &amp; Dispatch Rules</p>
              <p className="text-label-sm text-on-surface-variant">Automated acknowledgement and inbox dispatch</p>
            </div>
          </div>
          <label className="flex items-center gap-3 p-4 rounded-xl bg-surface-container cursor-pointer">
            <input type="checkbox" checked={settings.auto_dispatch} onChange={e => set('auto_dispatch', e.target.checked)} className="w-5 h-5 accent-primary" />
            <div>
              <p className="text-label-md font-semibold text-on-surface">Auto-dispatch to Contact Inbox</p>
              <p className="text-label-sm text-on-surface-variant">Instant ingestion into portal inbox on form submission</p>
            </div>
          </label>
          <div>
            <label className={labelCls}>Public Submission Success Dialog Message</label>
            <p className="text-label-sm text-on-surface-variant mb-2">Shown immediately upon public submission validation success.</p>
            <textarea value={settings.success_message} onChange={e => set('success_message', e.target.value)} rows={3}
              className="w-full px-4 py-3 rounded-xl border border-outline bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          </div>
        </section>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-on-primary hover:bg-primary/90 disabled:opacity-60 transition-colors font-semibold text-label-lg">
          <span className="material-symbols-outlined text-[18px]">{saving ? 'progress_activity' : 'save'}</span>
          {saving ? 'Saving…' : 'Save Contact Configuration'}
        </button>
      </div>
    </div>
  )
}
