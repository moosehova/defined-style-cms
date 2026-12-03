'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Submission failed.'); setStatus('error'); return }
      setStatus('success')
    } catch {
      setError('Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-success/10 border border-success/30 rounded-xl p-10 text-center">
        <span className="material-symbols-outlined text-6xl text-success mb-4">mark_email_read</span>
        <h3 className="text-xl font-semibold text-on-surface mb-2">Message Received!</h3>
        <p className="text-on-surface-variant">
          Thank you, <strong>{form.name}</strong>! We&apos;ll get back to you at {form.email} within 24 hours.
        </p>
      </div>
    )
  }

  const field = (id: keyof typeof form, label: string, type = 'text', required = false, placeholder = '') => (
    <div>
      <label className="block text-sm font-medium text-on-surface mb-1" htmlFor={id}>
        {label}{required && ' *'}
      </label>
      <input
        id={id} type={type} required={required} value={form[id]}
        onChange={e => setForm(f => ({ ...f, [id]: e.target.value }))}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 border border-outline rounded-lg text-on-surface bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
      />
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {field('name', 'Full Name', 'text', true, 'Your name')}
        {field('email', 'Email Address', 'email', true, 'you@example.com')}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {field('phone', 'Phone Number', 'tel', false, '+260 97 000 0000')}
        <div>
          <label className="block text-sm font-medium text-on-surface mb-1" htmlFor="subject">Subject</label>
          <select
            id="subject" value={form.subject}
            onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
            className="w-full px-4 py-2.5 border border-outline rounded-lg text-on-surface bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
          >
            <option value="">Select a topic</option>
            <option value="general">General Enquiry</option>
            <option value="programmes">Programme Information</option>
            <option value="events">Event Registration</option>
            <option value="corporate">Corporate Wellness</option>
            <option value="partnerships">Partnerships & Sponsorship</option>
            <option value="media">Media & Press</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-on-surface mb-1" htmlFor="message">Message *</label>
        <textarea
          id="message" required rows={5} value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          placeholder="How can we help you?"
          className="w-full px-4 py-2.5 border border-outline rounded-lg text-on-surface bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm resize-none"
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
        className="w-full py-3 bg-primary text-on-primary font-semibold rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === 'loading' ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-on-primary/30 border-t-on-primary rounded-full" />
            Sending…
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-xl">send</span>
            Send Message
          </>
        )}
      </button>
    </form>
  )
}
