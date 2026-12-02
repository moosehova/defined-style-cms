// @ts-nocheck
export const dynamic = 'force-dynamic'

export default function PartnershipEnquiriesPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full px-margin-lg py-space-lg space-y-space-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="flex flex-col space-y-space-xs max-w-3xl">
<div className="flex items-center gap-space-xs">
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
<span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          Live Inbound Gateway
        </span>
<span className="font-label-sm text-label-sm text-outline">Lusaka HQ Hub</span>
</div>
<h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
        Partnership Enquiries Desk
      </h1>
<p className="font-body-md text-body-md text-on-surface-variant">
        Manage inbound partnership proposals from corporate bodies, community groups, and sports institutions. Build genuine long-term relationships without commercial sponsorship tiers.
      </p>
</div>
<div className="flex items-center gap-space-sm flex-shrink-0">
<button className="inline-flex items-center gap-space-xs px-5 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px] text-outline">tune</span>
<span>Filter by Category</span>
</button>
<button className="inline-flex items-center gap-space-xs px-5 h-10 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px]">download</span>
<span>Export Inquiries (CSV)</span>
</button>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
<div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-outline uppercase tracking-wider">Open Proposals</span>
<span className="font-display-sm text-display-sm font-bold text-on-surface mt-space-xs">0</span>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[22px]">inbox</span>
</div>
</div>
<div className="mt-space-md flex items-center gap-space-xs font-body-sm text-body-sm text-outline">
<span className="w-2 h-2 rounded-full bg-success"></span>
<span>Clean partnership queue</span>
</div>
<div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-primary/5 pointer-events-none"></div>
</div>
<div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-outline uppercase tracking-wider">Corporate Inquiries</span>
<span className="font-display-sm text-display-sm font-bold text-on-surface mt-space-xs">0</span>
</div>
<div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
<span className="material-symbols-outlined text-[22px]">corporate_fare</span>
</div>
</div>
<div className="mt-space-md flex items-center gap-space-xs font-body-sm text-body-sm text-outline">
<span className="material-symbols-outlined text-[14px]">apartment</span>
<span>B2B &amp; workplace health</span>
</div>
<div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-secondary-fixed/30 pointer-events-none"></div>
</div>
<div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-outline uppercase tracking-wider">Community Collabs</span>
<span className="font-display-sm text-display-sm font-bold text-on-surface mt-space-xs">0</span>
</div>
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
<span className="material-symbols-outlined text-[22px]">diversity_3</span>
</div>
</div>
<div className="mt-space-md flex items-center gap-space-xs font-body-sm text-body-sm text-outline">
<span className="material-symbols-outlined text-[14px]">groups</span>
<span>Grassroots initiatives</span>
</div>
<div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-tertiary-fixed/30 pointer-events-none"></div>
</div>
<div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-outline uppercase tracking-wider">Assigned to Team</span>
<span className="font-display-sm text-display-sm font-bold text-on-surface mt-space-xs">0</span>
</div>
<div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[22px]">assignment_ind</span>
</div>
</div>
<div className="mt-space-md flex items-center gap-space-xs font-body-sm text-body-sm text-outline">
<span className="material-symbols-outlined text-[14px]">hourglass_empty</span>
<span>Pending triage</span>
</div>
<div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-primary-fixed/30 pointer-events-none"></div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
<div className="lg:col-span-7 flex flex-col space-y-space-md">
<div className="rounded-xl bg-surface-container-low p-space-md shadow-sm space-y-space-md">
<div className="flex items-center gap-space-xs overflow-x-auto pb-1 scrollbar-none">
<button className="px-3.5 py-1.5 rounded-lg bg-secondary-container text-on-surface font-label-md text-label-md whitespace-nowrap" type="button">
            All (0)
          </button>
<button className="px-3.5 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md whitespace-nowrap transition-colors" type="button">
            New (0)
          </button>
<button className="px-3.5 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md whitespace-nowrap transition-colors" type="button">
            Under Review (0)
          </button>
<button className="px-3.5 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md whitespace-nowrap transition-colors" type="button">
            In Discussion (0)
          </button>
<button className="px-3.5 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md whitespace-nowrap transition-colors" type="button">
            Partnered (0)
          </button>
<button className="px-3.5 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md whitespace-nowrap transition-colors" type="button">
            Archived (0)
          </button>
</div>
<div className="relative">
<span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input className="w-full bg-surface pl-11 pr-4 py-2.5 rounded-lg font-body-sm text-body-sm text-on-surface placeholder-outline focus:outline-none focus:bg-surface-container-lowest shadow-inner" placeholder="Search by organization, contact person, or interest area..." type="text" />
</div>
</div>
<div className="relative rounded-2xl bg-surface-container-low p-space-xl shadow-sm text-center flex flex-col items-center justify-center overflow-hidden min-h-[460px]">
<div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none"></div>
<div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-tl from-secondary-fixed/20 via-transparent to-transparent pointer-events-none"></div>
<div className="relative mb-space-md">
<div className="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center text-primary shadow-sm mx-auto">
<span className="material-symbols-outlined text-[40px]">handshake</span>
</div>
<div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-surface-container-low flex items-center justify-center">
<span className="material-symbols-outlined text-success text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;">verified</span>
</div>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface font-semibold max-w-md">
          No Partnership Enquiries in Queue
        </h3>
<p className="font-body-md text-body-md text-on-surface-variant max-w-lg mt-space-sm">
          New collaboration proposals submitted via the public Partners &amp; Sponsors page will stream directly into this desk for administrative review.
        </p>
<div className="mt-space-lg p-space-md rounded-xl bg-surface-container max-w-md text-left flex items-start gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
<div className="flex flex-col space-y-0.5">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Automatic Intake Capture</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Submissions capture organization name, contact details, partnership category, and proposed collaboration scope.
            </p>
</div>
</div>
<div className="mt-space-lg flex items-center gap-space-sm">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-outline">
<span className="material-symbols-outlined text-[16px]">bolt</span>
            Realtime WebSocket sync ready
          </span>
<span className="text-outline font-label-sm text-label-sm">•</span>
<span className="font-label-sm text-label-sm text-outline">Last refreshed just now</span>
</div>
</div>
</div>
<div className="lg:col-span-5 flex flex-col space-y-space-md">
<div className="rounded-2xl bg-surface-container-low p-space-lg shadow-sm flex flex-col">
<div className="flex items-center justify-between pb-space-sm border-b-0">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-outline text-[20px]">assignment</span>
<span className="font-label-md text-label-md text-outline uppercase tracking-wider">Console Inspector</span>
</div>
<span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm">
            Standby Mode
          </span>
</div>
<div className="mt-space-md p-space-md rounded-xl bg-surface-container text-left flex flex-col gap-space-xs shadow-sm">
<h2 className="font-title-md text-title-md text-on-surface font-semibold">
            Proposal Details &amp; Officer Disposition
          </h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Select an inquiry from the queue to view full submission text, assign a team member, write internal administrator notes, and respond via official email or WhatsApp.
          </p>
</div>
<div className="mt-space-lg space-y-space-md opacity-60 pointer-events-none select-none">
<div className="flex flex-col space-y-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Organization Classification</label>
<div className="relative">
<select className="w-full bg-surface-container-highest px-4 py-2.5 rounded-xl font-body-sm text-body-sm text-on-surface appearance-none cursor-not-allowed" disabled>
<option>Corporate Wellness Initiative</option>
<option>Community Group / Grassroots</option>
<option>Event Supporter / Aerobics Mania</option>
<option>Sports Institution / Academy</option>
<option>Media &amp; Public Relations Supporter</option>
</select>
<span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">arrow_drop_down</span>
</div>
</div>
<div className="flex flex-col space-y-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Assigned Officer</label>
<div className="relative">
<select className="w-full bg-surface-container-highest px-4 py-2.5 rounded-xl font-body-sm text-body-sm text-on-surface appearance-none cursor-not-allowed" disabled>
<option>Unassigned (Awaiting Review)</option>
<option>Super Admin (admin@definedstyle.zm)</option>
<option>Head of Corporate Outreach</option>
<option>Community Coordinator - Lusaka</option>
</select>
<span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">arrow_drop_down</span>
</div>
</div>
<div className="flex flex-col space-y-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Internal Notes &amp; Action Log</label>
<textarea className="w-full bg-surface-container-highest p-3.5 rounded-xl font-body-sm text-body-sm text-on-surface resize-none cursor-not-allowed" disabled placeholder="Add an internal note or collaboration agreement milestone..." rows="4"></textarea>
</div>
<div className="pt-space-xs space-y-space-sm">
<div className="grid grid-cols-2 gap-space-sm">
<button className="inline-flex items-center justify-center gap-space-xs h-10 px-4 rounded-full bg-surface-container-highest text-on-surface-variant font-label-md text-label-md cursor-not-allowed" disabled type="button">
<span className="material-symbols-outlined text-[18px]">mail</span>
<span>Reply via Email</span>
</button>
<button className="inline-flex items-center justify-center gap-space-xs h-10 px-4 rounded-full bg-surface-container-highest text-on-surface-variant font-label-md text-label-md cursor-not-allowed" disabled type="button">
<span className="material-symbols-outlined text-[18px]">chat</span>
<span>Open WhatsApp</span>
</button>
</div>
<div className="grid grid-cols-2 gap-space-sm">
<button className="inline-flex items-center justify-center gap-space-xs h-10 px-4 rounded-full bg-surface-container-highest text-on-surface-variant font-label-md text-label-md cursor-not-allowed" disabled type="button">
<span className="material-symbols-outlined text-[18px]">forum</span>
<span>Mark In Discussion</span>
</button>
<button className="inline-flex items-center justify-center gap-space-xs h-10 px-4 rounded-full bg-surface-container-highest text-error font-label-md text-label-md cursor-not-allowed" disabled type="button">
<span className="material-symbols-outlined text-[18px]">archive</span>
<span>Archive Proposal</span>
</button>
</div>
</div>
</div>
<div className="mt-space-lg pt-space-md border-t-0 bg-surface-container p-space-md rounded-xl flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline text-[20px]">security</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-semibold">Triage Policy</span>
<span className="font-label-sm text-label-sm text-outline">Response target ≤ 48 business hours</span>
</div>
</div>
<span className="font-label-sm text-label-sm text-primary font-medium">Standard SLA</span>
</div>
</div>
</div>
</div>
</div>
    </div>
  )
}
