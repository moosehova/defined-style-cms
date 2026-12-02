'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      router.push('/admin')
    } else {
      const d = await res.json()
      setError(d.error || 'Login failed')
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-space-md bg-surface">
      <div className="flex flex-col w-full max-w-5xl mx-auto py-space-xl px-margin lg:px-margin-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">

          {/* Left Column: Branding & System Status */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-space-xl">
            <div className="space-y-space-md">
              {/* Logo */}
              <div className="inline-block p-space-sm bg-surface-container-lowest rounded-xl shadow-sm">
                <img
                  alt="Defined Style Fitness Zambia Logo"
                  className="h-12 w-auto object-contain"
                  src="/logo.png"
                />
              </div>
              <div className="space-y-space-xs">
                <span className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm uppercase tracking-wider font-semibold">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                  Lusaka Operations Hub
                </span>
                <h1 className="text-headline-lg font-headline-lg font-bold text-on-surface tracking-tight">
                  Defined Style CMS
                </h1>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Sign in to manage the public website, events, and community communications across our fitness centers.
                </p>
              </div>
            </div>

            {/* System Status Card */}
            <div className="relative overflow-hidden rounded-xl bg-surface-container p-space-lg shadow-sm">
              <div className="relative z-10 flex flex-col space-y-space-md">
                <div className="flex items-center justify-between">
                  <span className="text-title-sm font-title-sm text-on-surface font-medium flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
                    System Status
                  </span>
                  <span className="text-label-sm font-label-sm px-space-sm py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-medium">
                    v1.0.0 Stable
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-space-md pt-space-xs">
                  <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col">
                    <span className="text-label-sm font-label-sm text-on-surface-variant">Live Site</span>
                    <span className="text-headline-sm font-headline-sm font-semibold text-primary mt-1">Online</span>
                    <span className="text-body-sm font-body-sm text-success mt-0.5 flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-sm">check_circle</span> Connected
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col">
                    <span className="text-label-sm font-label-sm text-on-surface-variant">Database</span>
                    <span className="text-headline-sm font-headline-sm font-semibold text-tertiary mt-1">Neon</span>
                    <span className="text-body-sm font-body-sm text-on-surface-variant mt-0.5 flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-sm">schedule</span> Realtime sync
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Login Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface-container-lowest rounded-xl p-space-lg sm:p-space-xl shadow-xl flex flex-col space-y-space-lg">
              <div className="space-y-space-xs">
                <div className="flex items-center justify-between">
                  <span className="text-title-lg font-title-lg font-semibold text-on-surface">Administrative Sign In</span>
                  <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                </div>
                <p className="text-body-md font-body-md text-on-surface-variant">
                  Enter your authenticated Zambia organization credentials.
                </p>
              </div>

              {error && (
                <div className="p-space-md rounded-lg bg-surface-container-high border-l-4 border-error flex items-start gap-space-sm text-on-surface shadow-sm">
                  <span className="material-symbols-outlined text-error text-xl shrink-0 mt-0.5">error</span>
                  <div className="flex-1 space-y-0.5">
                    <p className="text-label-md font-label-md font-semibold text-error">Invalid Credentials</p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">{error}</p>
                  </div>
                  <button type="button" onClick={() => setError('')} className="text-outline hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-space-lg">
                {/* Username/Email Input */}
                <div className="space-y-space-xs">
                  <label className="block text-label-md font-label-md font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="adminEmail">
                    Username
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-space-md text-outline material-symbols-outlined pointer-events-none text-xl">
                      alternate_email
                    </span>
                    <input
                      className="w-full pl-12 pr-space-md py-3.5 bg-surface-container rounded-lg text-body-lg font-body-lg text-on-surface placeholder-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                      id="adminEmail"
                      placeholder="Enter admin username"
                      required
                      type="text"
                      value={form.username}
                      onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-space-xs">
                  <div className="flex justify-between items-center">
                    <label className="block text-label-md font-label-md font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="adminPassword">
                      Workstation Password
                    </label>
                  </div>
                  <div className="relative flex items-center">
                    <span className="absolute left-space-md text-outline material-symbols-outlined pointer-events-none text-xl">
                      key
                    </span>
                    <input
                      className="w-full pl-12 pr-12 py-3.5 bg-surface-container rounded-lg text-body-lg font-body-lg text-on-surface placeholder-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                      id="adminPassword"
                      placeholder="••••••••••••"
                      required
                      type={showPass ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    />
                    <button
                      className="absolute right-space-md text-outline hover:text-on-surface focus:outline-none transition-colors"
                      onClick={() => setShowPass(s => !s)}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-xl">{showPass ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>

                {/* Remember checkbox */}
                <div className="flex items-center justify-between pt-space-xs">
                  <label className="flex items-center gap-space-sm cursor-pointer select-none">
                    <input
                      defaultChecked
                      className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary cursor-pointer"
                      type="checkbox"
                    />
                    <span className="text-body-md font-body-md text-on-surface">Remember this workstation</span>
                  </label>
                  <span className="hidden sm:inline-flex items-center gap-1 text-label-sm font-label-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm text-success">lock_clock</span>
                    30-day session
                  </span>
                </div>

                {/* Submit */}
                <button
                  className="w-full py-3.5 px-space-lg rounded-full bg-primary-container hover:opacity-95 text-on-primary text-label-lg font-label-lg font-semibold shadow-md transition-all flex items-center justify-center gap-space-sm disabled:opacity-60"
                  disabled={loading}
                  type="submit"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                      <span>Authenticating Access…</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Admin Console</span>
                      <span className="material-symbols-outlined text-xl">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>

              {/* Security footnote */}
              <div className="pt-space-md bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm">
                <span className="material-symbols-outlined text-primary text-xl shrink-0 mt-0.5">shield</span>
                <div className="space-y-0.5">
                  <p className="text-label-sm font-label-sm font-semibold text-on-surface">
                    Secured with Role-Based Access Control.
                  </p>
                  <p className="text-body-sm font-body-sm text-on-surface-variant">
                    Authorized personnel only. All access attempts and administrative modifications are audited continuously.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
