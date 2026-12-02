export const dynamic = 'force-dynamic'

export default function CorporateWellnessPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Interactive Feedback Banner */}
<div className="hidden fixed bottom-6 right-6 z-50 bg-primary text-on-primary px-space-md py-space-sm rounded-full shadow-xl flex items-center gap-space-sm transition-all duration-300" id="save-toast">
<span className="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;">check_circle</span>
<span className="font-label-lg text-label-lg">Configuration changes saved successfully</span>
</div>
<div className="px-margin-lg py-space-lg flex flex-col gap-space-xl">
{/* Hero / Console Action Header */}
<div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-lg shadow-sm">
<div className="absolute -right-20 -top-24 w-96 h-96 rounded-full bg-gradient-to-br from-primary/10 via-surface-tint/5 to-transparent blur-3xl pointer-events-none"></div>
<div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
<div className="flex flex-col max-w-3xl">
<div className="flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold tracking-wider uppercase mb-space-xs">
<span className="material-symbols-outlined text-[16px]">domain</span>
<span>Institutional Services</span>
<span className="text-outline mx-1">•</span>
<span className="text-on-surface-variant font-normal">Lusaka HQ &amp; Copperbelt Operations</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Corporate Wellness Programme Manager</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs leading-relaxed">
            Configure workplace wellness packages, executive fitness consultations, ergonomic screenings, and employee vitality initiatives for Zambian organizations.
          </p>
</div>
{/* Action Ribbon */}
<div className="flex flex-wrap items-center gap-space-sm shrink-0">
<button className="h-10 px-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center gap-space-xs shadow-sm hover:bg-primary-container hover:shadow-md transition-all active:scale-[0.98]" type="button">
<span className="material-symbols-outlined text-[18px]">add</span>
<span>+ Add Wellness Offering</span>
</button>
<a className="h-10 px-space-md rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim font-label-lg text-label-lg flex items-center gap-space-xs transition-colors" href="#" target="_blank">
<span className="material-symbols-outlined text-[18px]">visibility</span>
<span>Preview Corporate Page</span>
</a>
<button className="h-10 px-space-md rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg flex items-center gap-space-xs hover:bg-surface-container-highest transition-colors" type="button">
<span className="material-symbols-outlined text-[18px]">assignment_turned_in</span>
<span>View Corporate Enquiries (0)</span>
</button>
</div>
</div>
</div>
{/* Live Metric Counter Row */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/* Metric 1 */}
<div className="relative overflow-hidden rounded-xl bg-surface-container p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Active Programmes</span>
<div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">fitness_center</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm text-on-surface font-bold">3</span>
<span className="font-label-sm text-label-sm text-success flex items-center gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Live
            </span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">Published on public website</span>
</div>
</div>
{/* Metric 2 */}
<div className="relative overflow-hidden rounded-xl bg-surface-container p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Pending Enquiries</span>
<div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">pending_actions</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm text-on-surface font-bold">0</span>
<span className="font-label-sm text-label-sm text-outline">Queue</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">All submissions reviewed</span>
</div>
</div>
{/* Metric 3 */}
<div className="relative overflow-hidden rounded-xl bg-surface-container p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Client Retainers</span>
<div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">handshake</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">Custom</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">Tailored proposals only</span>
</div>
</div>
{/* Metric 4 */}
<div className="relative overflow-hidden rounded-xl bg-surface-container p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Pricing Model</span>
<div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-on-secondary-container">
<span className="material-symbols-outlined text-[20px]">request_quote</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">Consultative RFP</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">No rigid commercial packages</span>
</div>
</div>
</div>
{/* Management Section & Cards */}
<div className="flex flex-col gap-space-md">
{/* Top Filters & Operational State Bar */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md bg-surface-container-low p-space-sm rounded-xl">
{/* Filter Tabs */}
<div className="flex items-center gap-space-xs overflow-x-auto pb-1 sm:pb-0" id="filter-tabs">
<button className="h-8 px-space-md rounded-lg bg-secondary-container text-on-surface font-label-md text-label-md flex items-center gap-space-xs transition-colors shrink-0" type="button">
<span className="material-symbols-outlined text-[16px]">done_all</span>
<span>All Programmes (3)</span>
</button>
<button className="h-8 px-space-md rounded-lg hover:bg-surface-container-high text-on-surface-variant font-label-md text-label-md flex items-center gap-space-xs transition-colors shrink-0" type="button">
<span>Published (3)</span>
</button>
<button className="h-8 px-space-md rounded-lg hover:bg-surface-container-high text-on-surface-variant font-label-md text-label-md flex items-center gap-space-xs transition-colors shrink-0" type="button">
<span>Drafts (0)</span>
</button>
<button className="h-8 px-space-md rounded-lg hover:bg-surface-container-high text-on-surface-variant font-label-md text-label-md flex items-center gap-space-xs transition-colors shrink-0" type="button">
<span>Archived (0)</span>
</button>
</div>
{/* Inline Meta */}
<div className="flex items-center gap-space-sm px-space-sm text-on-surface-variant font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
<span>CMS sync active • Lusaka Timezone (GMT+2)</span>
</div>
</div>
{/* Offering Cards Grid (3 Columns) */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
{/* CARD 1 */}
<div className="flex flex-col rounded-xl bg-surface-container-low shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
{/* Thumbnail Scrim Area */}
<div className="relative w-full h-48 bg-cover bg-center overflow-hidden" data-alt="A modern corporate fitness suite in Lusaka Zambia with executive business professionals undergoing supervised heart rate and cardiovascular conditioning with an athletic coach. Clean bright natural lighting with high-end fitness apparatus in rich navy and subtle lilac accents." style="background-image: url(&#39;https://lh3.googleusercontent.com/aida-public/AB6AXuCiWFuMd4_5BJwSapb-4JxafXk099XVsrzP6i1ZtHtPxjH_n-OuU9SPOUVHd0OIROeW2TtybvDlAjGiZAxz6YBTHjg3lnO0dTWwJiTYMJjzBAiG4j9Z4CBh1x62uUQTDgmvybqQrvS6MlXlEaXbFeOW4VBRyIWzL_F_hhF1J5tykpFMLBSGCvsDXCDr4oIKjkzNVZIZLTq4AAQ60Nl8zRcoAfUU_d60-MBAmlAdg_Y&#39;)">
<div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent"></div>
<div className="absolute top-space-sm left-space-sm flex items-center gap-space-xs">
<span className="px-space-sm py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold">
                Workplace Ergonomics &amp; Screening
              </span>
</div>
<div className="absolute top-space-sm right-space-sm">
<span className="px-space-sm py-0.5 rounded-full bg-success text-on-primary font-label-sm text-label-sm font-medium flex items-center gap-1 shadow-sm">
<span className="w-1.5 h-1.5 rounded-full bg-on-primary"></span> Published
              </span>
</div>
<div className="absolute bottom-space-sm left-space-md right-space-md flex justify-between items-end">
<div className="flex items-center gap-1 text-surface-container-lowest font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px]">history_toggle_off</span>
<span>Updated 2 days ago</span>
</div>
<div className="px-space-sm py-0.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface-container-lowest font-label-sm text-label-sm">
                0 Pending Leads
              </div>
</div>
</div>
{/* Content Body */}
<div className="p-space-md flex flex-col flex-1 justify-between gap-space-md bg-surface-container-lowest">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<h2 className="font-title-md text-title-md text-on-surface font-semibold group-hover:text-primary transition-colors">Executive Cardio &amp; Biometric Health</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed line-clamp-3">
                Tailored on-premise cardio fitness, biometric health screenings, posture assessments, and executive conditioning.
              </p>
</div>
{/* Meta metrics preview */}
<div className="rounded-lg bg-surface-container-low p-space-sm flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-outline">Target Demographic</span>
<span className="font-title-sm text-title-sm text-on-surface font-medium">C-Suite &amp; Dept Heads</span>
</div>
<div className="flex flex-col text-right">
<span className="font-label-sm text-label-sm text-outline">Delivery</span>
<span className="font-title-sm text-title-sm text-on-surface font-medium">On-Site &amp; Hybrid</span>
</div>
</div>
{/* Action Cluster */}
<div className="flex flex-col gap-space-xs pt-space-xs">
<div className="grid grid-cols-2 gap-space-xs">
<button className="h-9 px-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">edit</span>
<span>Edit Content</span>
</button>
<button className="h-9 px-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">image</span>
<span>Replace Image</span>
</button>
</div>
<div className="flex items-center justify-between pt-space-xs">
<button className="text-primary hover:text-primary-container font-label-md text-label-md flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>Toggle Visibility</span>
</button>
<button className="text-error hover:bg-error-container/30 px-space-xs py-1 rounded font-label-md text-label-md flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">unpublished</span>
<span>Unpublish</span>
</button>
</div>
</div>
</div>
</div>
{/* CARD 2 */}
<div className="flex flex-col rounded-xl bg-surface-container-low shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
{/* Thumbnail Scrim Area */}
<div className="relative w-full h-48 bg-cover bg-center overflow-hidden" data-alt="An energetic group fitness session with diverse Zambian employees participating in high impact staff aerobics on an open corporate lawn in Lusaka. An instructor on a platform motivates the crowd in energetic athletic attire under soft sunlight. Vibrant community wellness atmosphere." style="background-image: url(&#39;https://lh3.googleusercontent.com/aida-public/AB6AXuD6DbqvJNBOu6D1R0tKbRued_teiidKOC0Zx3p1eM3lu-gHSQRjh-Tb3wz5BcNgxKtZAo8a-YvFr6GS8GnpYcdoPA5IfQysgrGNCh9NDGm4th0pV9nqhpp1G2pjVmTYKWT6XmeonYVSRrGZiPWXn6CZ1IPtoj3MPMdAT4MPF2AXwhsLbz_bBQDDPTU6fh1Ht_7fDtHY8Ma8wMoMfWg5Qt3VsRK3vV63KO2snZ78C4I&#39;)">
<div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent"></div>
<div className="absolute top-space-sm left-space-sm flex items-center gap-space-xs">
<span className="px-space-sm py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold">
                Group Mass Aerobics
              </span>
</div>
<div className="absolute top-space-sm right-space-sm">
<span className="px-space-sm py-0.5 rounded-full bg-success text-on-primary font-label-sm text-label-sm font-medium flex items-center gap-1 shadow-sm">
<span className="w-1.5 h-1.5 rounded-full bg-on-primary"></span> Published
              </span>
</div>
<div className="absolute bottom-space-sm left-space-md right-space-md flex justify-between items-end">
<div className="flex items-center gap-1 text-surface-container-lowest font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px]">history_toggle_off</span>
<span>Updated 1 week ago</span>
</div>
<div className="px-space-sm py-0.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface-container-lowest font-label-sm text-label-sm">
                0 Pending Leads
              </div>
</div>
</div>
{/* Content Body */}
<div className="p-space-md flex flex-col flex-1 justify-between gap-space-md bg-surface-container-lowest">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<h2 className="font-title-md text-title-md text-on-surface font-semibold group-hover:text-primary transition-colors">High-Impact Staff Rejuvenation Aerobics</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed line-clamp-3">
                High-energy team aerobics sessions led by certified master trainers for corporate retreats, Friday fitness, and company wellness days.
              </p>
</div>
{/* Meta metrics preview */}
<div className="rounded-lg bg-surface-container-low p-space-sm flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-outline">Target Demographic</span>
<span className="font-title-sm text-title-sm text-on-surface font-medium">All Staff &amp; Enterprise</span>
</div>
<div className="flex flex-col text-right">
<span className="font-label-sm text-label-sm text-outline">Delivery</span>
<span className="font-title-sm text-title-sm text-on-surface font-medium">Outdoor / Auditoriums</span>
</div>
</div>
{/* Action Cluster */}
<div className="flex flex-col gap-space-xs pt-space-xs">
<div className="grid grid-cols-2 gap-space-xs">
<button className="h-9 px-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">edit</span>
<span>Edit Content</span>
</button>
<button className="h-9 px-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">image</span>
<span>Replace Image</span>
</button>
</div>
<div className="flex items-center justify-between pt-space-xs">
<button className="text-primary hover:text-primary-container font-label-md text-label-md flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>Toggle Visibility</span>
</button>
<button className="text-error hover:bg-error-container/30 px-space-xs py-1 rounded font-label-md text-label-md flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">unpublished</span>
<span>Unpublish</span>
</button>
</div>
</div>
</div>
</div>
{/* CARD 3 */}
<div className="flex flex-col rounded-xl bg-surface-container-low shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
{/* Thumbnail Scrim Area */}
<div className="relative w-full h-48 bg-cover bg-center overflow-hidden" data-alt="An ergonomic physical therapy practitioner assisting an office worker at a high-tech standing desk workstation in Lusaka Zambia. High precision spine alignment check, mobility stretches, warm corporate interior design with ergonomic equipment in refined blue and natural wood palette." style="background-image: url(&#39;https://lh3.googleusercontent.com/aida-public/AB6AXuDcQYwODViRADOrWRNK230Yx-uG6T3CDm0rdKM-3fVtNjjtvovkJtdWaQKL3YwEpvvrIrMKnmin5AdPxeKkWSoi4USUDOdMjAUq0Xc7Qy2S8ZUn2wH8t4Z3ilzo9sRlgT1NhJ3VlpZdq-UpnXlO1r_qFIDav5aPjqlxY4JK6LnYta31Rki_Cf4UwUTVJeFiXLT1olw-J5mksSM5BGJJ9GeHuz_VbjMYA8gW_yHRS3c&#39;)">
<div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent"></div>
<div className="absolute top-space-sm left-space-sm flex items-center gap-space-xs">
<span className="px-space-sm py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-label-sm font-semibold">
                Preventative Health
              </span>
</div>
<div className="absolute top-space-sm right-space-sm">
<span className="px-space-sm py-0.5 rounded-full bg-success text-on-primary font-label-sm text-label-sm font-medium flex items-center gap-1 shadow-sm">
<span className="w-1.5 h-1.5 rounded-full bg-on-primary"></span> Published
              </span>
</div>
<div className="absolute bottom-space-sm left-space-md right-space-md flex justify-between items-end">
<div className="flex items-center gap-1 text-surface-container-lowest font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px]">history_toggle_off</span>
<span>Updated 3 weeks ago</span>
</div>
<div className="px-space-sm py-0.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface-container-lowest font-label-sm text-label-sm">
                0 Pending Leads
              </div>
</div>
</div>
{/* Content Body */}
<div className="p-space-md flex flex-col flex-1 justify-between gap-space-md bg-surface-container-lowest">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<h2 className="font-title-md text-title-md text-on-surface font-semibold group-hover:text-primary transition-colors">Workplace Ergonomics &amp; Posture Audits</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed line-clamp-3">
                Desk posture evaluation, mobility stretches, stress-reduction physical conditioning designed to counter non-communicable lifestyle challenges.
              </p>
</div>
{/* Meta metrics preview */}
<div className="rounded-lg bg-surface-container-low p-space-sm flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-outline">Target Demographic</span>
<span className="font-title-sm text-title-sm text-on-surface font-medium">Sedentary &amp; Tech Teams</span>
</div>
<div className="flex flex-col text-right">
<span className="font-label-sm text-label-sm text-outline">Delivery</span>
<span className="font-title-sm text-title-sm text-on-surface font-medium">Desk-Side Audits</span>
</div>
</div>
{/* Action Cluster */}
<div className="flex flex-col gap-space-xs pt-space-xs">
<div className="grid grid-cols-2 gap-space-xs">
<button className="h-9 px-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">edit</span>
<span>Edit Content</span>
</button>
<button className="h-9 px-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">image</span>
<span>Replace Image</span>
</button>
</div>
<div className="flex items-center justify-between pt-space-xs">
<button className="text-primary hover:text-primary-container font-label-md text-label-md flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>Toggle Visibility</span>
</button>
<button className="text-error hover:bg-error-container/30 px-space-xs py-1 rounded font-label-md text-label-md flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">unpublished</span>
<span>Unpublish</span>
</button>
</div>
</div>
</div>
</div>
</div>
</div>
{/* Bottom Configuration Section: Corporate Booking Enquiry Form Settings */}
<div className="rounded-xl bg-surface-container-low p-space-lg shadow-sm flex flex-col gap-space-lg">
<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[24px]">tune</span>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Corporate Booking Enquiry Form Settings</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Enable or adjust required fields displayed on the public <span className="font-semibold text-on-surface">/corporate</span> client enquiry portal.
          </p>
</div>
<button className="h-10 px-space-lg rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center gap-space-xs shadow-sm hover:bg-primary-container transition-all active:scale-95 shrink-0" type="button">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>Save Configuration</span>
</button>
</div>
{/* Field Toggles Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
{/* Toggle Item 1: Company Name */}
<div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">corporate_fare</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Company Name</span>
<span className="font-label-sm text-label-sm text-outline">Mandatory baseline field</span>
</div>
</div>
{/* M3 Pill Switch: Active */}
<button aria-checked="true" className="w-[52px] h-[32px] rounded-full bg-primary flex items-center p-1 transition-colors" role="switch" type="button">
<span className="w-6 h-6 rounded-full bg-on-primary shadow-sm transform translate-x-4 transition-transform flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[14px]">check</span>
</span>
</button>
</div>
{/* Toggle Item 2: Number of Participants */}
<div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">groups</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Number of Participants</span>
<span className="font-label-sm text-label-sm text-outline">Capacity tiering (10-500+)</span>
</div>
</div>
{/* M3 Pill Switch: Active */}
<button aria-checked="true" className="w-[52px] h-[32px] rounded-full bg-primary flex items-center p-1 transition-colors" role="switch" type="button">
<span className="w-6 h-6 rounded-full bg-on-primary shadow-sm transform translate-x-4 transition-transform flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[14px]">check</span>
</span>
</button>
</div>
{/* Toggle Item 3: Preferred Start Date */}
<div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">calendar_today</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Preferred Start Date</span>
<span className="font-label-sm text-label-sm text-outline">Quarterly scheduling picker</span>
</div>
</div>
{/* M3 Pill Switch: Active */}
<button aria-checked="true" className="w-[52px] h-[32px] rounded-full bg-primary flex items-center p-1 transition-colors" role="switch" type="button">
<span className="w-6 h-6 rounded-full bg-on-primary shadow-sm transform translate-x-4 transition-transform flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[14px]">check</span>
</span>
</button>
</div>
{/* Toggle Item 4: Service Type */}
<div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">category</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Service Type Selection</span>
<span className="font-label-sm text-label-sm text-outline">Multi-select offering tags</span>
</div>
</div>
{/* M3 Pill Switch: Active */}
<button aria-checked="true" className="w-[52px] h-[32px] rounded-full bg-primary flex items-center p-1 transition-colors" role="switch" type="button">
<span className="w-6 h-6 rounded-full bg-on-primary shadow-sm transform translate-x-4 transition-transform flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[14px]">check</span>
</span>
</button>
</div>
{/* Toggle Item 5: Venue/On-site Preference */}
<div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">location_on</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Venue / On-Site Option</span>
<span className="font-label-sm text-label-sm text-outline">Location logistics preference</span>
</div>
</div>
{/* M3 Pill Switch: Active */}
<button aria-checked="true" className="w-[52px] h-[32px] rounded-full bg-primary flex items-center p-1 transition-colors" role="switch" type="button">
<span className="w-6 h-6 rounded-full bg-on-primary shadow-sm transform translate-x-4 transition-transform flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[14px]">check</span>
</span>
</button>
</div>
{/* Toggle Item 6: Executive Health Assessment Add-on (Optional) */}
<div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">medical_services</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Biometric Vitals Module</span>
<span className="font-label-sm text-label-sm text-outline">Clinical screening add-on</span>
</div>
</div>
{/* M3 Pill Switch: Inactive toggle for micro-interaction */}
<button aria-checked="false" className="w-[52px] h-[32px] rounded-full bg-surface-container-highest flex items-center p-1 transition-colors" role="switch" type="button">
<span className="w-6 h-6 rounded-full bg-outline shadow-sm transform translate-x-0 transition-transform"></span>
</button>
</div>
</div>
{/* Institutional Commercial Notice Banner */}
<div className="rounded-xl bg-surface-container p-space-md flex flex-col sm:flex-row items-start sm:items-center gap-space-md">
<div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[22px]">info</span>
</div>
<div className="flex flex-col flex-1">
<span className="font-label-lg text-label-lg text-on-surface font-semibold">Institutional Pricing Philosophy</span>
<p className="font-body-md text-body-md text-on-surface-variant mt-0.5 leading-relaxed">
            Corporate wellness fees are structured through bespoke proposals based on group size and session scope. No rigid public rate cards.
          </p>
</div>
<div className="flex items-center gap-space-xs shrink-0 self-end sm:self-center">
<span className="px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm font-medium">
            Strict RFP Protocol
          </span>
</div>
</div>
</div>
</div>
{/* Interactive Slide-over / Add Offering Modal */}
<div className="hidden fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm flex items-center justify-center p-4" id="new-offering-modal">
<div className="bg-surface-container-lowest rounded-xl max-w-xl w-full p-space-lg shadow-xl flex flex-col gap-space-md max-h-[921px] overflow-y-auto">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex flex-col">
<h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Add New Wellness Offering</h3>
<span className="font-body-sm text-body-sm text-on-surface-variant">Configure details for corporate catalog</span>
</div>
<button className="p-1 rounded-full hover:bg-surface-container-high text-on-surface-variant" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="flex flex-col gap-space-md">
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface-variant">Programme Title</label>
<input className="h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Executive Stress Decompression &amp; Yoga" type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface-variant">Category</label>
<select className="h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary">
<option>Workplace Ergonomics &amp; Screening</option>
<option>Group Mass Aerobics</option>
<option>Preventative Health</option>
<option>Mental Resilience &amp; Mindfulness</option>
<option>Executive Personal Training</option>
</select>
</div>
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface-variant">Scope / Detailed Summary</label>
<textarea className="p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Outline objectives, physical conditioning deliverables, and duration..." rows="3"></textarea>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Cover Photography</label>
<div className="flex items-center gap-space-md">
<div className="w-16 h-16 rounded-lg bg-surface-container flex items-center justify-center text-outline">
<span className="material-symbols-outlined text-[24px]">add_photo_alternate</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">Select from Media Library</span>
<span className="font-body-sm text-body-sm text-outline">High resolution 16:9 corporate wellness photography</span>
</div>
</div>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-md">
<button className="h-10 px-space-md rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors" type="button">
          Cancel
        </button>
<button className="h-10 px-space-lg rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors" type="button">
          Publish Offering
        </button>
</div>
</div>
</div>
<script>
    function triggerSaveAnimation() {
      const toast = document.getElementById('save-toast');
      if (!toast) return;
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 3500);
    }

    function toggleSwitch(btn) {
      const isChecked = btn.getAttribute('aria-checked') === 'true';
      const thumb = btn.querySelector('span');
      if (isChecked) {
        btn.setAttribute('aria-checked', 'false');
        btn.classList.remove('bg-primary');
        btn.classList.add('bg-surface-container-highest');
        thumb.classList.remove('translate-x-4', 'bg-on-primary');
        thumb.classList.add('translate-x-0', 'bg-outline');
        thumb.innerHTML = '';
      } else {
        btn.setAttribute('aria-checked', 'true');
        btn.classList.remove('bg-surface-container-highest');
        btn.classList.add('bg-primary');
        thumb.classList.remove('translate-x-0', 'bg-outline');
        thumb.classList.add('translate-x-4', 'bg-on-primary');
        thumb.innerHTML = '<span className="material-symbols-outlined text-primary text-[14px]">check</span>';
      }
    }

    function setFilter(activeBtn, filter) {
      const container = document.getElementById('filter-tabs');
      if (!container) return;
      const buttons = container.querySelectorAll('button');
      buttons.forEach(btn => {
        btn.classList.remove('bg-secondary-container', 'text-on-surface');
        btn.classList.add('hover:bg-surface-container-high', 'text-on-surface-variant');
      });
      activeBtn.classList.add('bg-secondary-container', 'text-on-surface');
      activeBtn.classList.remove('hover:bg-surface-container-high', 'text-on-surface-variant');
    }

    function showModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove('hidden');
    }

    function hideModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    }
  </script>
</div>
    </div>
  )
}
