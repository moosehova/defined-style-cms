'use client'
import { useState, useEffect } from 'react'

interface Setting {
  id: number
  key: string
  label: string
  value: string
  group_name: string
  sort_order: number
}

type SettingMap = Record<string, string>

const GROUP_ICONS: Record<string, string> = {
  'General': 'info',
  'Contact': 'contacts',
  'Social Media': 'share',
  'Features': 'toggle_on',
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([])
  const [values, setValues] = useState<SettingMap>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/site-settings').then(r => r.json()).then((rows: Setting[]) => {
      setSettings(rows)
      const map: SettingMap = {}
      rows.forEach(r => { map[r.key] = r.value })
      setValues(map)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const save = async () => {
    setSaving(true); setSaved(false)
    const updates = Object.entries(values).map(([key, value]) => ({ key, value }))
    await fetch('/api/site-settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updates) })
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const groups = Array.from(new Set(settings.map(s => s.group_name)))

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-display-sm font-display-sm text-on-surface mb-1">Website Settings</h1>
        <p className="text-body-md text-on-surface-variant">Configure your site name, contact details, social links, and feature toggles.</p>
      </div>

      {loading ? (
        <div className="text-on-surface-variant text-body-md flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Loading…
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map(group => {
            const groupSettings = settings.filter(s => s.group_name === group)
            return (
              <div key={group} className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/20">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant/20 bg-surface-container">
                  <span className="material-symbols-outlined text-primary text-[20px]">{GROUP_ICONS[group] || 'settings'}</span>
                  <h2 className="text-title-sm font-semibold text-on-surface">{group}</h2>
                </div>
                <div className="divide-y divide-outline-variant/10">
                  {groupSettings.map(s => (
                    <div key={s.key} className="px-5 py-4">
                      <label className="block text-label-md font-semibold text-on-surface mb-1.5">{s.label}</label>
                      {(s.key === 'aerobics_registration_open' || s.key === 'partnership_enquiries_open' || s.key === 'contact_form_open') ? (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setValues(v => ({ ...v, [s.key]: v[s.key] === 'true' ? 'false' : 'true' }))}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${values[s.key] === 'true' ? 'bg-primary' : 'bg-outline-variant'}`}
                          >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${values[s.key] === 'true' ? 'translate-x-6' : 'translate-x-1'}`} />
                          </button>
                          <span className={`text-body-md ${values[s.key] === 'true' ? 'text-primary font-medium' : 'text-on-surface-variant'}`}>
                            {values[s.key] === 'true' ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                      ) : s.key.endsWith('_url') ? (
                        <input
                          type="url"
                          value={values[s.key] || ''}
                          onChange={e => setValues(v => ({ ...v, [s.key]: e.target.value }))}
                          placeholder="https://"
                          className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface text-body-md outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                        />
                      ) : (
                        <input
                          type="text"
                          value={values[s.key] || ''}
                          onChange={e => setValues(v => ({ ...v, [s.key]: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface text-body-md outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={save}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-on-primary text-label-lg font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"
            >
              {saving ? <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                : <span className="material-symbols-outlined text-[18px]">save</span>}
              {saving ? 'Saving…' : 'Save Settings'}
            </button>
            {saved && (
              <span className="flex items-center gap-1.5 text-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px] text-success">check_circle</span>
                Settings saved
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
