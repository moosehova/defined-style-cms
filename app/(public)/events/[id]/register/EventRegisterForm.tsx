'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function EventRegisterForm({ eventId, eventTitle }: { eventId: string; eventTitle: string }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch(`/api/public/events/${eventId}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Registration failed.'); setStatus('error'); return }
      setStatus('success')
    } catch {
      setError('Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-success/10 border border-success/30 rounded-xl p-8 text-center">
        <span className="material-symbols-outlined text-5xl text-success mb-3">check_circle</span>
        <h3 className="text-xl font-semibold text-on-surface mb-2">Registration Confirmed!</h3>
        <p className="text-on-surface-variant mb-6">
          You&apos;re registered for <strong>{eventTitle}</strong>. We&apos;ll send confirmation to {form.email}.
        </p>
        <Link href="/events" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-full font-medium">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
          Back to Events
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-outline-variant rounded-xl p-6 space-y-5">
      <div>
        <label className="block text-sm font-medium text-on-surface mb-1" htmlFor="name">Full Name *</label>
        <input
          id="name" type="text" required value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          className="w-full px-4 py-2.5 border border-outline rounded-lg text-on-surface bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="Your full name"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-on-surface mb-1" htmlFor="email">Email Address *</label>
        <input
          id="email" type="email" required value={form.email}
          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          className="w-full px-4 py-2.5 border border-outline rounded-lg text-on-surface bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-on-surface mb-1" htmlFor="phone">Phone Number</label>
        <input
          id="phone" type="tel" value={form.phone}
          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          className="w-full px-4 py-2.5 border border-outline rounded-lg text-on-surface bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="+260 97 000 0000"
        />
      </div>
      {error && (
        <div className="flex items-center gap-2 text-error text-sm bg-error-container p-3 rounded-lg">
          <span className="material-symbols-outlined text-base">error</span>
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-3 bg-primary text-on-primary font-semibold rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60"
      >
        {status === 'loading' ? 'Registering…' : 'Complete Registration'}
      </button>
      <p className="text-xs text-on-surface-variant text-center">
        By registering, you agree to our terms and consent to being contacted about this event.
      </p>
    </form>
  )
}
