export const dynamic = 'force-dynamic'

export default function HomepageManagerPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full pb-space-xl">
{/* Top Command Bar */}
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
<div className="flex flex-col">
<div className="flex items-center gap-space-sm mb-space-xs">
<span className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Homepage Manager</span>
<div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span>
<span>Live v2.4</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
        Configure each section of the main landing page. Changes synchronize in real-time to the inspector and update the public website upon publishing.
      </p>
</div>
{/* Global CTA Buttons */}
<div className="flex flex-wrap items-center gap-space-sm">
<button className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface-variant hover:text-error hover:bg-error-container transition-all font-label-lg text-label-lg" type="button">
<span className="material-symbols-outlined text-[18px]">restart_alt</span>
<span>Discard Changes</span>
</button>
<button className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-highest text-primary hover:bg-surface-container-high transition-all font-label-lg text-label-lg shadow-sm" id="preview-tab-btn" type="button">
<span className="material-symbols-outlined text-[18px]">visibility</span>
<span>Preview Homepage</span>
</button>
<button className="inline-flex items-center gap-space-xs px-space-lg py-space-xs rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary transition-all" id="publish-btn" type="button">
<span className="material-symbols-outlined text-[18px]">rocket_launch</span>
<span>Publish to Live Site</span>
</button>
</div>
</div>
{/* Main Canvas: Two Columns (Editor Accordion Panels + Mini Live Wireframe Inspector) */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
{/* Left Column: Section-by-Section Accordion Editors (8 cols) */}
<div className="xl:col-span-8 flex flex-col gap-space-md">
{/* Navigation pill tabs for quick jump */}
<div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs no-scrollbar">
<a className="px-space-md py-1.5 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md whitespace-nowrap hover:bg-secondary-container transition-colors" href="#sec-hero">1. Hero &amp; Stats</a>
<a className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors" href="#sec-disciplines">2. Disciplines</a>
<a className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors" href="#sec-spotlight">3. Aerobics Spotlight</a>
<a className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors" href="#sec-founder">4. Founder Story</a>
<a className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors" href="#sec-cta">5. Bottom CTA</a>
<a className="px-space-md py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors" href="#sec-marquee">6. Partners Ticker</a>
</div>
{/* SECTION 1: HERO & IMPACT STATS */}
<section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg transition-all hover:shadow-md" id="sec-hero">
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm text-title-sm font-bold">01</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Hero Master Header &amp; Metric Pillars</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">First impact above the fold: mission statement, video/photo backdrop, and live impact statistics.</p>
</div>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">Active Live</span>
</div>
<div className="space-y-space-md pt-space-xs">
{/* Primary Heading */}
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Primary Super-Heading</label>
<input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-highest font-body-lg text-body-lg text-on-surface outline-none focus:bg-surface-container-high focus:shadow-[0_0_0_2px_#1d4ed8] transition-all" id="input-hero-title" type="text" value="BUILDING A HEALTHIER, FITTER AND MORE ACTIVE ZAMBIA." />
</div>
{/* Subheading */}
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Introductory Subtitle &amp; Narrative</label>
<textarea className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-highest font-body-md text-body-md text-on-surface outline-none focus:bg-surface-container-high focus:shadow-[0_0_0_2px_#1d4ed8] transition-all" id="input-hero-sub" rows="2">Defined Style Health &amp; Fitness Zambia champions a culture of movement, high-energy aerobics, corporate health and endurance running across Lusaka and beyond.</textarea>
</div>
{/* CTAs Row */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md bg-surface-container-low p-space-md rounded-xl">
{/* Primary CTA */}
<div className="space-y-space-xs">
<span className="inline-flex items-center gap-space-xs text-primary font-label-sm text-label-sm font-semibold uppercase">
<span className="material-symbols-outlined text-[16px]">touch_app</span> Primary Button
              </span>
<div className="grid grid-cols-2 gap-space-xs">
<input className="px-space-sm py-space-xs rounded bg-surface-container-lowest font-body-sm text-body-sm text-on-surface outline-none" id="input-btn-primary-label" type="text" value="Join the Movement" />
<input className="px-space-sm py-space-xs rounded bg-surface-container-lowest font-body-sm text-body-sm text-on-surface-variant outline-none" type="text" value="/programmes" />
</div>
</div>
{/* Secondary CTA */}
<div className="space-y-space-xs">
<span className="inline-flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm font-semibold uppercase">
<span className="material-symbols-outlined text-[16px]">link</span> Secondary Button
              </span>
<div className="grid grid-cols-2 gap-space-xs">
<input className="px-space-sm py-space-xs rounded bg-surface-container-lowest font-body-sm text-body-sm text-on-surface outline-none" type="text" value="Explore Programmes" />
<input className="px-space-sm py-space-xs rounded bg-surface-container-lowest font-body-sm text-body-sm text-on-surface-variant outline-none" type="text" value="/programmes" />
</div>
</div>
</div>
{/* Background Media Box */}
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Hero Background Media Asset</label>
<div className="flex flex-col sm:flex-row items-center gap-space-md p-space-md rounded-xl bg-surface-container-low">
<div className="relative w-full sm:w-48 h-28 rounded-lg overflow-hidden shadow-inner flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="High energy Zambian outdoor fitness session with energetic trainer leading a massive synchronized aerobics group under the bright morning Lusaka sun, vivid activewear with vibrant royal blue and emerald hues." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqc33anAT6WIA7y2UO0RUQny9Fsp3QhcIT8lcEykjapm2TlmCSQsE3G6RihMtReSRXaxu-JsLEEOpWDKzPsQeF55ZbqSUWtbZBScpAbV3hns2RQKGRZAxPw11vPMelGUDpzI4OGLwiAh0wH0BfJZLw1Alj25nPzxjT8yxlMMOeSIFhb8mDYRuQK_mTzAVA8TfXv1lDDGGsjFLYbQbKI0j5TOWPJIRB-hOI2PKFGeE" />
<span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-inverse-surface/80 text-inverse-on-surface font-label-sm text-[10px]">1920x1080</span>
</div>
<div className="flex-1 space-y-space-xs w-full">
<p className="font-title-sm text-title-sm text-on-surface font-medium">hero_aerobics_national_heroes.webp</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">4.2 MB • WebP Optimized • High dynamic range vibrant grade</p>
<div className="flex items-center gap-space-xs pt-space-xs">
<button className="px-space-md py-1 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-container-high text-label-sm font-label-sm transition-colors" type="button">Replace Media</button>
<button className="px-space-md py-1 rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-container text-label-sm font-label-sm transition-colors" type="button">Adjust Focal Point</button>
</div>
</div>
</div>
</div>
{/* Stats Bar Customizer */}
<div>
<div className="flex items-center justify-between mb-space-xs">
<label className="font-label-md text-label-md text-on-surface font-medium">Hero Stats Bar Editor (3-Pillar Impact)</label>
<span className="text-label-sm font-label-sm text-outline">Synchronizes to live member database</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm">
<div className="p-space-sm rounded-lg bg-surface-container-highest flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-on-surface-variant">Pillar 1 Metric</span>
<input className="font-title-md text-title-md text-primary font-bold bg-transparent outline-none" id="stat-1-val" type="text" value="12+ Years" />
<input className="font-body-sm text-body-sm text-on-surface-variant bg-transparent outline-none" id="stat-1-label" type="text" value="Of National Impact" />
</div>
<div className="p-space-sm rounded-lg bg-surface-container-highest flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-on-surface-variant">Pillar 2 Metric</span>
<input className="font-title-md text-title-md text-primary font-bold bg-transparent outline-none" id="stat-2-val" type="text" value="45k+" />
<input className="font-body-sm text-body-sm text-on-surface-variant bg-transparent outline-none" id="stat-2-label" type="text" value="Active Participants" />
</div>
<div className="p-space-sm rounded-lg bg-surface-container-highest flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-on-surface-variant">Pillar 3 Metric</span>
<input className="font-title-md text-title-md text-primary font-bold bg-transparent outline-none" id="stat-3-val" type="text" value="120+" />
<input className="font-body-sm text-body-sm text-on-surface-variant bg-transparent outline-none" id="stat-3-label" type="text" value="Corporate Partners" />
</div>
</div>
</div>
</div>
</section>
{/* SECTION 2: MOVEMENT DISCIPLINES GRID */}
<section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg transition-all hover:shadow-md" id="sec-disciplines">
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm text-title-sm font-bold">02</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Movement Disciplines Grid</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Configure key focus programs featured in the homepage interactive grid.</p>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="space-y-space-sm">
{/* Discipline item 1 */}
<div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline cursor-grab">drag_indicator</span>
<div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container-highest flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="Aerobic instructor on stage instructing hundreds of eager participants with wireless headset in Lusaka." src="https://lh3.googleusercontent.com/aida-public/AB6AXuANd-XqBuNcFQWV01XY-DzjbkJXNvehwairMUOqfJBiIkkZkRm3BSNFX03NUXqD7xgfbfmMJJv1VAIzdDKrfx6-zbZcfS2dPSkXyWs9obuMgGK2xMY_ikTobUTRjjs5QTGn09dIKc4mLuGNxGqcfKt3y2-q0-Q_KYe6ELHjkmo_gvxSj30nutGHEUhIkPAXilNHqlCl_3SLzyylNY7gI9E7gon-WC8A7fxKQPIwO0Q" />
</div>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-semibold">Public Fitness &amp; Aerobics Sessions</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Saturdays • OYDC Zambia • Free community tier</p>
</div>
</div>
<div className="flex items-center gap-space-md">
<span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-label-sm font-medium">Tag Enabled</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
{/* Discipline item 2 */}
<div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline cursor-grab">drag_indicator</span>
<div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container-highest flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="Corporate Zambian employees doing desk stretches and team wellness circuit inside modern office park." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz-NG30gWeMB9VH2U0mPSZclEz9tBqSJnvFzOLLQY9LmFf-tea21A7XvkJWAkarUNx8eOs5JcNz9H1NJ3TtWeMlqefAgEYIAoBCZhJHrQxpH4WqUflQG1xRxoupiU2fQP0k3t_krYvgR0gGpo7kvwh8v6ede89SrC_brgc2eO_8W9RaTvbfJFyPHm3QY5Xl-urvwsxnFfLkAZkCMrxRsVM-_tO8fN7UapxVdJcB8s" />
</div>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-semibold">Corporate Wellness &amp; Executive Health</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">On-premise fitness, biometric health screenings, stress audits</p>
</div>
</div>
<div className="flex items-center gap-space-md">
<span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-label-sm font-medium">Inquiry Button</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
{/* Discipline item 3 */}
<div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline cursor-grab">drag_indicator</span>
<div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container-highest flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="Massive crowd jumping during Aerobics Mania music session with Zambian flag banners in background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoo_bfr4OTSD64iBWLaHHy4w_9Qd0PeEZGvMpcmAutTjANKhDW7JzFiAGPwOHAJ15Q2ojEg-J4o8AVXJunlCW74hFvDAAr3q77EGkkUHjKABbYhMgYMxeOdQka_dFjUz1rLuiHIbfJf1viFOK5XAlj0DFqVdPWtYWwOUVRdGxZt2SgNzIt3dcUy5vuokfJFHqLiG3MH5P7LRrS8O7F0u93XoH3RRiubddunlcVKwI" />
</div>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-semibold">Aerobics Mania Signature Series</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Quarterly fitness festival with guest instructors and live DJ</p>
</div>
</div>
<div className="flex items-center gap-space-md">
<span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-label-sm font-medium">Featured Badge</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
{/* Discipline item 4 */}
<div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline cursor-grab">drag_indicator</span>
<div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container-highest flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="Marathon runners crossing the timing mat in Lusaka dawn light with hydration stations nearby." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-IWrNy0F0N9MnnKGGxZAze4J-pwvutR9IuFQP4SAZzmytvS3RmilI1YCxddi4HgPkpVJVjkTavJ-MKUbZjj4kmY8GuMnv5Kb2GBTPzBsJ0EqXhSOBA1iGx4ksRayI4zRDXgJAUeWz-2XkU8KCp15wjvYFxpMydlx4c7pZeaemGUsJHPsQfo7-5o2Th2JTZ1zBzveIZP5OyiPvjeaXsgt9A0RiStFS3z2Gd-Q1lho" />
</div>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-semibold">Marathons, 10K &amp; Road Running</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Pacers, training roadmaps, national road race staging</p>
</div>
</div>
<div className="flex items-center gap-space-md">
<span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-label-sm font-medium">Tag Enabled</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
</div>
<div className="flex items-center justify-between pt-space-md">
<button className="inline-flex items-center gap-space-xs text-primary font-label-md text-label-md hover:underline font-semibold" type="button">
<span className="material-symbols-outlined text-[18px]">add_circle</span> Add Discipline Card
          </button>
<div className="flex items-center gap-space-sm text-label-sm font-label-sm text-on-surface-variant">
<span>Show Pricing Badges</span>
<input className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
</section>
{/* SECTION 3: AEROBICS MANIA SPOTLIGHT FEATURE */}
<section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg transition-all hover:shadow-md" id="sec-spotlight">
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm text-title-sm font-bold">03</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Aerobics Mania Spotlight Feature</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">High-impact interactive banner showcasing our flagship quarterly event.</p>
</div>
</div>
<div className="flex items-center gap-space-xs">
<span className="font-label-sm text-label-sm text-outline">Visible</span>
<input checked className="w-5 h-5 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Select Linked Event Campaign</label>
<div className="relative">
<select className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-highest font-body-md text-body-md text-on-surface outline-none appearance-none cursor-pointer">
<option selected>Lusaka Community Aerobics - OYDC Sports Complex (24 Nov 2025)</option>
<option>Copperbelt Aerobics Invasion - Levy Mwanawasa Stadium</option>
<option>Independence Health FitFest - Showgrounds Lusaka</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-3 text-outline pointer-events-none text-[20px]">expand_more</span>
</div>
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Spotlight Callout Pill</label>
<input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-highest font-body-md text-body-md text-on-surface outline-none" type="text" value="NEXT FLAGSHIP EVENT • REGISTRATIONS OPEN" />
</div>
</div>
</section>
{/* SECTION 4: FOUNDER & MISSION SECTION */}
<section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg transition-all hover:shadow-md" id="sec-founder">
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm text-title-sm font-bold">04</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Founder &amp; Mission Narrative</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Profile of Makungo Muyembe and the foundational story of Defined Style Fitness.</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-space-md items-start">
{/* Founder portrait upload */}
<div className="md:col-span-4 flex flex-col items-center p-space-md bg-surface-container-low rounded-xl text-center">
<div className="w-28 h-28 rounded-full overflow-hidden shadow-md mb-space-sm">
<img className="w-full h-full object-cover" data-alt="Portrait of Makungo Muyembe, an energetic and charismatic Zambian fitness founder wearing branded blue athletic apparel with confident smile in Lusaka gym setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8Y8_FQWcXNmeeZU7qEwkFWsr41UNxyiYqEV3aV5DyYQOjOIYe0UtcaQg2eLaOfbHmLeRsLodTRi0R4TNGbOi2SxzpUqcvbq67AIRL5hqdNV_Y3GNfuvXYZkN-Lo_tKyPR0SzVWLrM3EWkaUMlClCboLrFNEER0Szx4tH0754Lwibp2SsC0TBjNRfC7SdLLVbgXT_7BL_eChZOfYusXlACsMAaMG84yqa0G5rs3hk" />
</div>
<p className="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</p>
<p className="font-label-sm text-label-sm text-on-surface-variant mb-space-sm">Founder &amp; Master Fitness Director</p>
<button className="w-full py-1.5 px-space-sm rounded-full bg-surface-container-highest hover:bg-surface-container-high text-primary font-label-sm text-label-sm font-medium transition-colors" type="button">
              Update Portrait
            </button>
</div>
{/* Copy editor */}
<div className="md:col-span-8 space-y-space-sm">
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Section Heading</label>
<input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-highest font-body-md text-body-md text-on-surface outline-none" type="text" value="Fitness that brings people together." />
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Founder Quotation / Manifesto</label>
<textarea className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-highest font-body-md text-body-md text-on-surface outline-none" rows="3">&#34;Physical wellness is not a privilege; it is the vital foundation of every vibrant community. Defined Style was born out of an urgency to make aerobic fitness exhilarating, accessible, and deeply communal for all Zambians.&#34;</textarea>
</div>
<div className="grid grid-cols-2 gap-space-sm pt-space-xs">
<div>
<label className="block font-label-sm text-label-sm text-outline mb-1">Key Trait 1</label>
<input className="w-full px-space-sm py-1 rounded bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none" type="text" value="Over a decade of fitness leadership" />
</div>
<div>
<label className="block font-label-sm text-label-sm text-outline mb-1">Key Trait 2</label>
<input className="w-full px-space-sm py-1 rounded bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none" type="text" value="Certified Aerobic Choreographer &amp; Trainer" />
</div>
</div>
</div>
</div>
</section>
{/* SECTION 5: CALL TO ACTION BANNER */}
<section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg transition-all hover:shadow-md" id="sec-cta">
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm text-title-sm font-bold">05</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Call to Action High-Conversion Banner</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">The final bottom call-to-action on the landing page prior to footer.</p>
</div>
</div>
</div>
<div className="p-space-md rounded-xl bg-gradient-to-r from-primary/10 via-surface-container to-secondary-container/50 space-y-space-md">
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">Banner Headline</label>
<input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest font-title-sm text-title-sm text-on-surface outline-none" type="text" value="Your health is your greatest investment." />
</div>
<div>
<label className="block font-label-md text-label-md text-on-surface font-medium mb-space-xs">CTA Button Text</label>
<input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest font-title-sm text-title-sm text-on-surface outline-none" type="text" value="Register for Next Session" />
</div>
</div>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-space-sm">
<input checked className="w-4 h-4 rounded text-primary accent-primary" id="toggle-newsletter" type="checkbox" />
<label className="font-label-md text-label-md text-on-surface cursor-pointer" htmlFor="toggle-newsletter">Include fast email newsletter subscriber input field</label>
</div>
<span className="font-label-sm text-label-sm text-outline">Sends confirmation SMS/Email via Twilio</span>
</div>
</div>
</section>
{/* SECTION 6: PARTNERS & SUPPORTERS LOGO TICKER */}
<section className="rounded-xl bg-surface-container-lowest shadow-sm p-space-lg transition-all hover:shadow-md" id="sec-marquee">
<div className="flex items-center justify-between pb-space-md">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-title-sm text-title-sm font-bold">06</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Partner &amp; Sponsor Brand Marquee</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Manage the verified corporate partners displayed in the endless carousel.</p>
</div>
</div>
<button className="px-space-md py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold hover:bg-primary/20 transition-colors" type="button">
            + Add Partner Logo
          </button>
</div>
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
{/* Partner 1 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">Zanaco</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 2 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">MTN Zambia</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 3 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">ZESCO Limited</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 4 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">Airtel Zambia</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 5 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">Stanbic Bank</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 6 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">Trade Kings</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 7 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">Zamtel</span>
<input className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
{/* Partner 8 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-bold tracking-tight">OYDC Sports</span>
<input checked className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
</div>
</div>
</section>
</div>
{/* Right Column: Clean Live Wireframe Inspector (4 cols) */}
<div className="xl:col-span-4 sticky top-20 flex flex-col gap-space-sm">
<div className="flex items-center justify-between px-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">devices</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Live Homepage Inspector</span>
</div>
<div className="flex items-center gap-1 bg-surface-container-high rounded-full p-0.5">
<button className="p-1 rounded-full bg-surface-container-lowest text-primary shadow-sm" id="view-desktop-btn" title="Desktop preview">
<span className="material-symbols-outlined text-[16px]">desktop_windows</span>
</button>
<button className="p-1 rounded-full text-on-surface-variant hover:text-on-surface" id="view-mobile-btn" title="Mobile view">
<span className="material-symbols-outlined text-[16px]">smartphone</span>
</button>
</div>
</div>
{/* Device Viewport Container */}
<div className="w-full rounded-2xl bg-surface-container-lowest shadow-md overflow-hidden transition-all" id="inspector-viewport">
{/* Mock Browser Chrome Header */}
<div className="h-8 bg-surface-container-highest px-space-md flex items-center justify-between">
<div className="flex items-center gap-1.5">
<span className="w-2.5 h-2.5 rounded-full bg-outline-variant"></span>
<span className="w-2.5 h-2.5 rounded-full bg-outline-variant"></span>
<span className="w-2.5 h-2.5 rounded-full bg-outline-variant"></span>
</div>
<span className="font-label-sm text-[11px] text-on-surface-variant px-space-md py-0.5 rounded bg-surface-container-lowest/80">definedstylefitness.com/</span>
<span className="material-symbols-outlined text-[14px] text-outline">refresh</span>
</div>
{/* Wireframe Scrollable Preview Content */}
<div className="h-[620px] overflow-y-auto p-space-sm space-y-space-sm bg-surface-dim/30">
{/* Mock Hero Wireframe */}
<div className="relative rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm">
<div className="relative h-44 bg-surface-container-highest">
<img className="w-full h-full object-cover" data-alt="Energetic group exercise in Lusaka with Defined Style Fitness branding, vibrant daylight scene." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOt5dKZpFRrpNry2NBjB0r5WmatPuYuGRgOdNy2nbpnLGEctFJ2DdUPCUv5rKLfEFKlSsNp_2EdmTE8bmOjy1B4darROFrAAdP61wk7rUXd8bIjYXT9qBKHpkOlU2HT61Uw7FQVQg-Jy1Lsu3wyRSuyNyfkb981Y9ynWDXOwrdhfOqY37sHQra8oi6CRRoJnLDCv24Cn4C7CEcehqp2X9zBjOesHG9B7dFHL5pki0" />
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-space-sm text-white">
<span className="font-label-sm text-[9px] uppercase tracking-wider text-secondary-fixed">Live Hero Preview</span>
<p className="font-title-sm text-[13px] leading-tight font-bold text-white uppercase drop-shadow-sm" id="live-hero-title-text">
                  BUILDING A HEALTHIER, FITTER AND MORE ACTIVE ZAMBIA.
                </p>
<div className="mt-1 flex items-center gap-1">
<span className="px-2 py-0.5 rounded-full bg-primary-container text-white font-label-sm text-[10px] font-semibold" id="live-hero-cta-pill">Join the Movement</span>
<span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-label-sm text-[10px]">Explore</span>
</div>
</div>
</div>
{/* Mock Stats Bar Mini */}
<div className="grid grid-cols-3 bg-surface-container-high p-2 text-center text-on-surface">
<div>
<span className="font-label-md text-[11px] font-bold text-primary block leading-none" id="live-stat-1">12+ Years</span>
<span className="font-label-sm text-[8px] text-on-surface-variant">Impact</span>
</div>
<div>
<span className="font-label-md text-[11px] font-bold text-primary block leading-none" id="live-stat-2">45k+</span>
<span className="font-label-sm text-[8px] text-on-surface-variant">Active</span>
</div>
<div>
<span className="font-label-md text-[11px] font-bold text-primary block leading-none" id="live-stat-3">120+</span>
<span className="font-label-sm text-[8px] text-on-surface-variant">Corporates</span>
</div>
</div>
</div>
{/* Mock Disciplines Mini Grid */}
<div className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm space-y-2">
<div className="flex items-center justify-between">
<span className="font-label-md text-[11px] font-bold text-on-surface">Featured Disciplines</span>
<span className="font-label-sm text-[9px] text-primary">View all (5)</span>
</div>
<div className="grid grid-cols-2 gap-1.5">
<div className="p-1.5 rounded bg-surface-container-low flex flex-col">
<span className="font-label-sm text-[10px] font-semibold text-on-surface truncate">Aerobics Sessions</span>
<span className="font-label-sm text-[8px] text-outline">Every Saturday</span>
</div>
<div className="p-1.5 rounded bg-surface-container-low flex flex-col">
<span className="font-label-sm text-[10px] font-semibold text-on-surface truncate">Corporate Wellness</span>
<span className="font-label-sm text-[8px] text-outline">B2B Programs</span>
</div>
<div className="p-1.5 rounded bg-surface-container-low flex flex-col">
<span className="font-label-sm text-[10px] font-semibold text-on-surface truncate">Aerobics Mania</span>
<span className="font-label-sm text-[8px] text-outline">Flagship Events</span>
</div>
<div className="p-1.5 rounded bg-surface-container-low flex flex-col">
<span className="font-label-sm text-[10px] font-semibold text-on-surface truncate">Road Running</span>
<span className="font-label-sm text-[8px] text-outline">Marathons</span>
</div>
</div>
</div>
{/* Mock Spotlight Banner */}
<div className="p-2.5 rounded-xl bg-primary text-on-primary flex items-center justify-between">
<div>
<span className="font-label-sm text-[8px] tracking-wider uppercase text-on-primary/80 block">Upcoming Feature</span>
<span className="font-label-sm text-[11px] font-bold block leading-tight">Lusaka Community Aerobics</span>
<span className="font-label-sm text-[9px] text-on-primary/90">24 Nov 2025 • OYDC Zambia</span>
</div>
<span className="material-symbols-outlined text-[20px] text-on-primary">chevron_right</span>
</div>
{/* Mock Founder Section Mini */}
<div className="p-space-sm rounded-xl bg-surface-container-lowest shadow-sm flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-surface-container-high">
<img className="w-full h-full object-cover" data-alt="Avatar portrait of Makungo Muyembe smiling." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR0rSVSFTT5Iq14aEK6MRLo2Md7Q0ZLcN-J62rlliT1fj0hZ_hKIoVquT1myObGDN7HLZei8l36kr0rLAeBdkflAfNMQ_OWtrgJbpiD630lhcX5_laSPzgqRyFMAA1PGK6pj8d3-4hcTK2RQRJnRIsbrJCKqrDRVU1_dXTvwCtfUyambVyXCywZsL9F4ii104Hz8i6ug43-YUHL2PWtOHffnrOrVRwClQ4JxZKzTw" />
</div>
<div className="flex-1 min-w-0">
<p className="font-label-md text-[11px] font-bold text-on-surface truncate">&#34;Fitness that brings people together&#34;</p>
<p className="font-label-sm text-[9px] text-on-surface-variant truncate">Makungo Muyembe, Founder</p>
</div>
</div>
{/* Mock CTA & Partner Strip */}
<div className="p-2 rounded-xl bg-surface-container-highest text-center space-y-1">
<p className="font-label-md text-[10px] font-bold text-on-surface">Your health is your greatest investment.</p>
<div className="flex justify-center gap-2 text-outline font-label-sm text-[8px]">
<span>Zanaco</span> • <span>MTN</span> • <span>ZESCO</span> • <span>Airtel</span>
</div>
</div>
</div>
{/* Inspector status footer */}
<div className="p-space-sm bg-surface-container-high flex items-center justify-between">
<div className="flex items-center gap-1.5">
<span className="w-2 h-2 rounded-full bg-success"></span>
<span className="font-label-sm text-[11px] text-on-surface">Synchronized with draft</span>
</div>
<span className="font-label-sm text-[11px] text-outline">100% Scale</span>
</div>
</div>
{/* Quick Actions Card below inspector */}
<div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Publishing Checklist</span>
<div className="flex items-center gap-space-xs text-on-surface-variant text-label-sm font-label-sm">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>SEO Metadata valid for Lusaka, Zambia search engine crawlers</span>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant text-label-sm font-label-sm">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>High-res hero image converted to WebP with responsive srcset</span>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant text-label-sm font-label-sm">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>4 out of 5 movement tags mapped to valid booking routes</span>
</div>
</div>
</div>
</div>
</div>
<script>
  // Realtime Live Inspector Binding
  const inputHeroTitle = document.getElementById('input-hero-title');
  const liveHeroTitle = document.getElementById('live-hero-title-text');
  const inputBtnPrimaryLabel = document.getElementById('input-btn-primary-label');
  const liveHeroCtaPill = document.getElementById('live-hero-cta-pill');

  const stat1Val = document.getElementById('stat-1-val');
  const stat2Val = document.getElementById('stat-2-val');
  const stat3Val = document.getElementById('stat-3-val');
  const liveStat1 = document.getElementById('live-stat-1');
  const liveStat2 = document.getElementById('live-stat-2');
  const liveStat3 = document.getElementById('live-stat-3');

  if (inputHeroTitle && liveHeroTitle) {
    inputHeroTitle.addEventListener('input', (e) => {
      liveHeroTitle.textContent = e.target.value.trim() || 'BUILDING A HEALTHIER, FITTER AND MORE ACTIVE ZAMBIA.';
    });
  }

  if (inputBtnPrimaryLabel && liveHeroCtaPill) {
    inputBtnPrimaryLabel.addEventListener('input', (e) => {
      liveHeroCtaPill.textContent = e.target.value.trim() || 'Join the Movement';
    });
  }

  if (stat1Val && liveStat1) {
    stat1Val.addEventListener('input', (e) => {
      liveStat1.textContent = e.target.value;
    });
  }
  if (stat2Val && liveStat2) {
    stat2Val.addEventListener('input', (e) => {
      liveStat2.textContent = e.target.value;
    });
  }
  if (stat3Val && liveStat3) {
    stat3Val.addEventListener('input', (e) => {
      liveStat3.textContent = e.target.value;
    });
  }

  // Viewport switch toggle (desktop vs phone preview simulation)
  const viewDesktopBtn = document.getElementById('view-desktop-btn');
  const viewMobileBtn = document.getElementById('view-mobile-btn');
  const viewport = document.getElementById('inspector-viewport');

  if (viewMobileBtn && viewDesktopBtn && viewport) {
    viewMobileBtn.addEventListener('click', () => {
      viewport.classList.add('max-w-[320px]', 'mx-auto');
      viewMobileBtn.classList.add('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
      viewMobileBtn.classList.remove('text-on-surface-variant');
      viewDesktopBtn.classList.remove('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
      viewDesktopBtn.classList.add('text-on-surface-variant');
    });

    viewDesktopBtn.addEventListener('click', () => {
      viewport.classList.remove('max-w-[320px]', 'mx-auto');
      viewDesktopBtn.classList.add('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
      viewDesktopBtn.classList.remove('text-on-surface-variant');
      viewMobileBtn.classList.remove('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
      viewMobileBtn.classList.add('text-on-surface-variant');
    });
  }

  // Publish interaction feedback
  const publishBtn = document.getElementById('publish-btn');
  if (publishBtn) {
    publishBtn.addEventListener('click', () => {
      const origText = publishBtn.innerHTML;
      publishBtn.innerHTML = '<span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span><span>Publishing Live...</span>';
      publishBtn.disabled = true;
      setTimeout(() => {
        publishBtn.innerHTML = '<span className="material-symbols-outlined text-[18px]">check</span><span>Published Live!</span>';
        publishBtn.classList.remove('bg-primary-container');
        publishBtn.classList.add('bg-success');
        setTimeout(() => {
          publishBtn.innerHTML = origText;
          publishBtn.classList.remove('bg-success');
          publishBtn.classList.add('bg-primary-container');
          publishBtn.disabled = false;
        }, 2500);
      }, 1200);
    });
  }
</script>
    </div>
  )
}
