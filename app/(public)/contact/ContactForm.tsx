'use client'
import { useState } from 'react'

const categories = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'corporate', label: 'Corporate Wellness' },
  { value: 'aerobics', label: 'Aerobics Mania' },
  { value: 'events', label: 'Events & Marathons' },
  { value: 'partnerships', label: 'Partnerships & Sponsorships' },
  { value: 'media', label: 'Media & Press' },
  { value: 'other', label: 'Other' },
]

export default function ContactForm({ initialCategory }: { initialCategory?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [category, setCategory] = useState(initialCategory || '')

  if (submitted) {
    return (
      <div className="p-space-lg rounded-2xl bg-primary/5 border border-primary/20 flex items-start gap-space-md">
        <span className="material-symbols-outlined text-primary text-3xl shrink-0">check_circle</span>
        <div>
          <p className="font-title-md text-title-md font-bold text-on-surface">Message Sent!</p>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Thank you for reaching out. Our team will get back to you within 24–48 business hours.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form
      className="flex flex-col gap-space-lg"
      onSubmit={e => { e.preventDefault(); setSubmitted(true) }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="fullName">
            Full Name <span className="text-error">*</span>
          </label>
          <input
            id="fullName" type="text" required placeholder="Your full name"
            className="w-full bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="organization">
            Organization
          </label>
          <input
            id="organization" type="text" placeholder="Company or organization (optional)"
            className="w-full bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="email">
            Email Address <span className="text-error">*</span>
          </label>
          <input
            id="email" type="email" required placeholder="your@email.com"
            className="w-full bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="phone">
            Phone / WhatsApp
          </label>
          <input
            id="phone" type="tel" placeholder="+260 ..."
            className="w-full bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="category">
            Category <span className="text-error">*</span>
          </label>
          <select
            id="category" required value={category} onChange={e => setCategory(e.target.value)}
            className="w-full appearance-none bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          >
            <option value="">Select a category...</option>
            {categories.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="subject">
            Subject <span className="text-error">*</span>
          </label>
          <input
            id="subject" type="text" required placeholder="Brief subject line"
            className="w-full bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-label-lg text-label-lg text-on-surface font-medium">Preferred Contact Method</label>
        <div className="flex gap-space-lg flex-wrap">
          {['Email', 'Phone', 'WhatsApp'].map(method => (
            <label key={method} className="inline-flex items-center gap-space-xs cursor-pointer">
              <input
                type="radio" name="contactMethod" value={method.toLowerCase()}
                defaultChecked={method === 'Email'}
                className="accent-primary w-4 h-4"
              />
              <span className="font-body-md text-body-md text-on-surface">{method}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="message">
          Message <span className="text-error">*</span>
        </label>
        <textarea
          id="message" required rows={5}
          placeholder="Tell us how we can help..."
          className="w-full bg-surface-container-low text-on-surface rounded-xl p-space-md font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-all shadow-md flex items-center justify-center gap-space-xs"
      >
        <span>Submit Enquiry</span>
        <span className="material-symbols-outlined text-lg">send</span>
      </button>
    </form>
  )
}
