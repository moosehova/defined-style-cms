'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function CorporateWellnessPage() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      {/* Hero */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-primary-fixed rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-secondary-container rounded-full blur-2xl opacity-50 pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-margin-lg pt-space-xl pb-space-lg">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-secondary-container shadow-sm mb-space-md">
              <span className="material-symbols-outlined text-primary text-[18px]">vital_signs</span>
              <span className="font-label-md text-label-md text-on-secondary-fixed tracking-wide uppercase font-semibold">Healthier People. Stronger Workplaces.</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg md:text-[40px] md:leading-[48px] text-on-surface font-semibold tracking-tight">
              Corporate Wellness
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm max-w-2xl">
              Submit corporate wellness enquiries and workplace fitness booking requests for your organization.
            </p>
            <div className="grid grid-cols-3 gap-space-md w-full max-w-2xl mt-space-lg p-space-md rounded-2xl bg-surface-container-low shadow-sm">
              {[
                { stat: '120+', label: 'Corporate Clients' },
                { stat: '98.4%', label: 'Staff Engagement' },
                { stat: 'Lusaka & Beyond', label: 'Nationwide Reach' },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center">
                  <span className="font-title-lg text-title-lg text-primary font-bold">{s.stat}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1280px] mx-auto px-margin-lg pb-space-xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Booking Form */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl p-space-lg md:p-space-xl shadow-md">
            <div className="flex items-center gap-space-sm pb-space-md border-b border-outline-variant/20">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">corporate_fare</span>
              </div>
              <div>
                <h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Corporate Wellness Booking Request</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Tailored on-site fitness, group aerobics, and health diagnostics for your team.</p>
              </div>
            </div>

            {submitted ? (
              <div className="mt-space-lg p-space-lg rounded-2xl bg-primary/5 border border-primary/20 flex items-start gap-space-md">
                <span className="material-symbols-outlined text-primary text-3xl shrink-0">check_circle</span>
                <div>
                  <p className="font-title-md text-title-md font-bold text-on-surface">Request Submitted!</p>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">Thank you for your enquiry. Our corporate wellness team will contact you within 24 business hours.</p>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-space-lg mt-space-md" onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  {[
                    { id: 'companyName', label: 'Company Name', required: true, placeholder: 'e.g. First Quantum Minerals' },
                    { id: 'contactPerson', label: 'Contact Person', required: true, placeholder: 'Full Name' },
                    { id: 'email', label: 'Work Email', required: true, placeholder: 'name@company.com', type: 'email' },
                    { id: 'phone', label: 'Phone / WhatsApp', required: false, placeholder: '+260 ...', type: 'tel' },
                  ].map(field => (
                    <div key={field.id} className="flex flex-col gap-1.5">
                      <label className="font-label-lg text-label-lg text-on-surface font-medium flex items-center gap-1" htmlFor={field.id}>
                        {field.label} {field.required && <span className="text-error">*</span>}
                      </label>
                      <input
                        id={field.id}
                        type={field.type || 'text'}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="w-full bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="staffCount">
                      Number of Staff
                    </label>
                    <select id="staffCount" className="w-full appearance-none bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm">
                      <option value="">Select range...</option>
                      <option>10–50 employees</option>
                      <option>51–200 employees</option>
                      <option>201–500 employees</option>
                      <option>500+ employees</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="frequency">
                      Session Frequency
                    </label>
                    <select id="frequency" className="w-full appearance-none bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm">
                      <option value="">Select frequency...</option>
                      <option>Weekly</option>
                      <option>Bi-weekly</option>
                      <option>Monthly</option>
                      <option>Quarterly</option>
                      <option>One-time event</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label-lg text-label-lg text-on-surface font-medium" htmlFor="requirements">
                    Programme Requirements <span className="text-error">*</span>
                  </label>
                  <textarea
                    id="requirements"
                    required
                    rows={4}
                    placeholder="Describe your workplace wellness goals, available spaces, any specific health challenges..."
                    className="w-full bg-surface-container-low text-on-surface rounded-xl p-space-md font-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-all shadow-md flex items-center justify-center gap-space-xs"
                >
                  <span>Submit Booking Request</span>
                  <span className="material-symbols-outlined text-lg">send</span>
                </button>
              </form>
            )}
          </div>

          {/* Right sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-outline-variant/20">
              <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-space-md">What&apos;s Included</h3>
              <ul className="space-y-space-sm">
                {[
                  { icon: 'fitness_center', text: 'Certified instructor-led group aerobics' },
                  { icon: 'monitor_heart', text: 'Health diagnostics & screenings' },
                  { icon: 'self_improvement', text: 'Ergonomic workspace assessments' },
                  { icon: 'analytics', text: 'Monthly wellness progress reports' },
                  { icon: 'location_on', text: 'On-site delivery at your premises' },
                  { icon: 'schedule', text: 'Flexible scheduling to suit your team' },
                ].map(item => (
                  <li key={item.text} className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-primary text-xl shrink-0 mt-0.5">{item.icon}</span>
                    <span className="font-body-md text-body-md text-on-surface-variant">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary rounded-2xl p-space-lg shadow-sm text-on-primary">
              <span className="material-symbols-outlined text-3xl mb-space-sm block">handshake</span>
              <h3 className="font-title-md text-title-md font-bold mb-1">Trusted by 120+ Organizations</h3>
              <p className="font-body-sm text-body-sm text-on-primary/80">Including ABSA, First Quantum, NatSave, ZICA, and government institutions across Zambia.</p>
              <Link href="/partners" className="inline-flex items-center gap-space-xs mt-space-md font-label-md text-label-md text-on-primary hover:text-on-primary/80 transition-colors">
                View Our Partners
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
