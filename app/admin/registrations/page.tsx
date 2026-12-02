// @ts-nocheck
export const dynamic = 'force-dynamic'

const html = `<div class="flex flex-col w-full">
<!-- Interactive & Layout Main Frame -->
<div class="px-margin-lg py-space-lg flex flex-col gap-space-lg max-w-[1440px] mx-auto w-full">
<!-- Top Action / Header Utility Bar -->
<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm text-outline font-label-sm uppercase tracking-wider">
<span class="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span>Community Operations &amp; Check-Ins</span>
<span>•</span>
<span class="text-primary font-semibold">Lusaka Hub</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Event Registrations</h1>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Monitor participant registrations across free Aerobics Mania community sessions, road races, and fitness walks. Export participant data for on-the-ground check-ins.
        </p>
</div>
<!-- Action Controls -->
<div class="flex items-center gap-space-sm flex-wrap self-start md:self-auto">
<!-- Event Filter Selector -->
<div class="relative">
<button class="h-10 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg rounded-full flex items-center gap-space-xs transition-colors shadow-sm" id="eventDropdownBtn" type="button">
<span class="material-symbols-outlined text-[18px] text-primary">event</span>
<span id="selectedEventText">All Scheduled Events (0)</span>
<span class="material-symbols-outlined text-[18px] text-outline ml-1">expand_more</span>
</button>
<div class="hidden absolute right-0 mt-2 w-64 bg-surface-container-lowest rounded-xl shadow-xl z-30 p-2 border-0" id="eventDropdownMenu">
<div class="px-3 py-2 text-label-sm text-outline uppercase font-semibold">Scheduled Programs</div>
<div class="px-3 py-4 text-center text-body-sm text-on-surface-variant bg-surface-container-low rounded-lg">
              No published events active
            </div>
</div>
</div>
<!-- Filter by Status Button -->
<div class="relative">
<button class="h-10 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg rounded-full flex items-center gap-space-xs transition-colors shadow-sm" id="statusDropdownBtn" type="button">
<span class="material-symbols-outlined text-[18px] text-secondary">tune</span>
<span>Filter Status</span>
<span class="material-symbols-outlined text-[18px] text-outline ml-1">expand_more</span>
</button>
<div class="hidden absolute right-0 mt-2 w-48 bg-surface-container-lowest rounded-xl shadow-xl z-30 p-1.5 border-0" id="statusDropdownMenu">
<button class="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface flex items-center justify-between">
<span>All Statuses</span>
<span class="material-symbols-outlined text-[16px] text-primary">check</span>
</button>
<button class="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface-variant flex items-center justify-between">
<span>Confirmed</span>
<span class="text-label-sm text-outline">0</span>
</button>
<button class="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface-variant flex items-center justify-between">
<span>Waitlist</span>
<span class="text-label-sm text-outline">0</span>
</button>
<button class="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface-variant flex items-center justify-between">
<span>Cancelled</span>
<span class="text-label-sm text-outline">0</span>
</button>
</div>
</div>
<!-- Export CSV (Zero-state Awareness) -->
<button class="h-10 px-space-lg bg-surface-container-high text-outline cursor-not-allowed font-label-lg rounded-full flex items-center gap-space-xs transition-all shadow-none opacity-60" disabled title="No participant records available to export" type="button">
<span class="material-symbols-outlined text-[18px]">file_download</span>
<span>Export CSV</span>
</button>
</div>
</div>
<!-- Top Metric Cards Grid (Zero Baseline M3 Surface Architecture) -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
<!-- Metric 1: Total Registrations -->
<div class="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div class="flex items-center justify-between">
<span class="font-label-sm uppercase tracking-wider text-outline font-semibold">Total Registrations</span>
<div class="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">how_to_reg</span>
</div>
</div>
<div class="mt-space-md flex flex-col">
<div class="flex items-baseline gap-space-xs">
<span class="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span class="font-label-md text-label-md text-outline">athletes</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant mt-1">No registered participants yet</span>
</div>
<div class="w-full bg-surface-container-highest h-1 rounded-full mt- space-md overflow-hidden">
<div class="bg-primary h-full w-0"></div>
</div>
</div>
<!-- Metric 2: Active Event Sessions -->
<div class="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div class="flex items-center justify-between">
<span class="font-label-sm uppercase tracking-wider text-outline font-semibold">Active Sessions</span>
<div class="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-[20px]">calendar_month</span>
</div>
</div>
<div class="mt-space-md flex flex-col">
<div class="flex items-baseline gap-space-xs">
<span class="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span class="font-label-md text-label-md text-outline">sessions</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant mt-1">Awaiting scheduled events</span>
</div>
<div class="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
<div class="bg-secondary h-full w-0"></div>
</div>
</div>
<!-- Metric 3: Live Check-In Rate -->
<div class="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div class="flex items-center justify-between">
<span class="font-label-sm uppercase tracking-wider text-outline font-semibold">Check-In Rate</span>
<div class="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-warning">
<span class="material-symbols-outlined text-[20px]">fact_check</span>
</div>
</div>
<div class="mt-space-md flex flex-col">
<div class="flex items-baseline gap-space-xs">
<span class="font-display-sm text-display-sm font-bold text-outline">--%</span>
<span class="font-label-md text-label-md text-outline">ground attendance</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant mt-1">Calculated during live sessions</span>
</div>
<div class="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
<div class="bg-warning h-full w-0"></div>
</div>
</div>
<!-- Metric 4: Participation Model Policy -->
<div class="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div class="flex items-center justify-between">
<span class="font-label-sm uppercase tracking-wider text-outline font-semibold">Participation Model</span>
<div class="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-success">
<span class="material-symbols-outlined text-[20px]">volunteer_activism</span>
</div>
</div>
<div class="mt-space-md flex flex-col">
<div class="flex items-baseline gap-space-xs">
<span class="font-display-sm text-display-sm font-bold text-success">100% Free</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant mt-1">Default community access policy</span>
</div>
<div class="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
<div class="bg-success h-full w-full"></div>
</div>
</div>
</div>
<!-- Filter, Search & Segmented Navigation Strip -->
<div class="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col lg:flex-row gap-space-md items-stretch lg:items-center justify-between">
<!-- Search Input with Zambian dialing code hint -->
<div class="relative flex-1 max-w-xl">
<span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input class="w-full bg-surface-container-low hover:bg-surface-container focus:bg-surface-container-lowest pl-11 pr-space-md py-2.5 rounded-xl font-body-sm text-body-sm text-on-surface placeholder:text-outline outline-none transition-all focus:ring-2 focus:ring-primary/20" id="participantSearchInput" placeholder="Search participant by name, phone (+260...), or email..." type="text">
<button class="hidden absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1" id="clearSearchBtn">
<span class="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
<!-- Status Filter Tabs / Chips -->
<div class="flex items-center gap-space-xs overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
<button class="px-space-md py-1.5 rounded-lg bg-secondary-container text-on-secondary-fixed font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>All</span>
<span class="px-1.5 py-0.5 rounded-full bg-surface-container-lowest text-on-surface text-label-sm font-bold">0</span>
</button>
<button class="px-space-md py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>Confirmed</span>
<span class="px-1.5 py-0.5 rounded-full bg-surface-container-low text-outline text-label-sm">0</span>
</button>
<button class="px-space-md py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>Waitlist</span>
<span class="px-1.5 py-0.5 rounded-full bg-surface-container-low text-outline text-label-sm">0</span>
</button>
<button class="px-space-md py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>Cancelled</span>
<span class="px-1.5 py-0.5 rounded-full bg-surface-container-low text-outline text-label-sm">0</span>
</button>
</div>
</div>
<!-- Main Workspace: Asymmetric Grid with Data View & Inspector Drawer -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
<!-- Primary Data Area (8 columns on large screens) -->
<div class="lg:col-span-8 flex flex-col gap-space-md">
<!-- Table Frame / Empty Canvas -->
<div class="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden min-h-[580px] flex flex-col justify-between">
<!-- Mock Table Header (Gives realistic enterprise context) -->
<div class="bg-surface-container-low px-space-lg py-space-sm flex items-center text-outline font-label-sm uppercase tracking-wider">
<div class="w-10 flex items-center justify-center">
<span class="material-symbols-outlined text-[18px]">check_box_outline_blank</span>
</div>
<div class="flex-1 px-space-sm">Participant Name</div>
<div class="w-36 hidden sm:block px-space-sm">Contact (Zambia)</div>
<div class="w-32 hidden md:block px-space-sm">Session Type</div>
<div class="w-24 text-center px-space-sm">Status</div>
<div class="w-12 text-center">Action</div>
</div>
<!-- Empty State Presentation Canvas -->
<div class="flex flex-col items-center justify-center py-space-xl px-space-lg text-center my-auto">
<!-- Graphic Illustration Container -->
<div class="relative w-44 h-44 mb-space-lg flex items-center justify-center">
<!-- Soft Blue Ambient Glow -->
<div class="absolute inset-0 bg-primary/10 rounded-full blur-xl transform scale-110"></div>
<!-- Soft Blue Primary Graphic Disc -->
<div class="relative w-36 h-36 rounded-full bg-surface-container-low flex items-center justify-center shadow-inner">
<!-- Ticket / Calendar Decorative Composition -->
<div class="relative w-24 h-24 bg-surface-container-lowest rounded-2xl shadow-md p-3 flex flex-col justify-between transform -rotate-3 hover:rotate-0 transition-transform duration-300">
<div class="flex items-center justify-between pb-1 bg-surface-container-high rounded-md px-1.5 py-1">
<span class="material-symbols-outlined text-primary text-[16px]">directions_run</span>
<span class="text-label-sm text-primary font-bold">DSF ZAMBIA</span>
</div>
<!-- Dotted Divider Line -->
<div class="w-full flex items-center justify-between px-1">
<div class="w-2 h-2 rounded-full bg-surface-container-low -ml-3"></div>
<div class="flex-1 mx-1 border-t-2 border-dotted border-outline-variant"></div>
<div class="w-2 h-2 rounded-full bg-surface-container-low -mr-3"></div>
</div>
<div class="flex items-center justify-between text-outline">
<div class="flex flex-col items-start">
<span class="text-[9px] uppercase font-bold text-outline">Entry</span>
<span class="text-[11px] font-bold text-success leading-tight">FREE ACCESS</span>
</div>
<span class="material-symbols-outlined text-surface-tint text-[22px]">confirmation_number</span>
</div>
</div>
<!-- Floating Accent Icon Badge -->
<div class="absolute -bottom-1 -right-1 w-11 h-11 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg">
<span class="material-symbols-outlined text-[20px]">how_to_reg</span>
</div>
</div>
</div>
<!-- Empty State Typography -->
<h2 class="font-title-lg text-title-lg text-on-surface font-bold">No Event Registrations Found</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-md mt-space-xs">
              Participant registrations for Aerobics Mania and supported community road races will appear here once an event session is published and open for free public registration.
            </p>
<!-- Quick Action Button Row -->
<div class="mt-space-lg flex flex-wrap items-center justify-center gap-space-sm">
<a class="h-10 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg flex items-center gap-space-xs shadow-md hover:shadow-lg transition-all" href="#">
<span class="material-symbols-outlined text-[18px]">add</span>
<span>Create Aerobics Session</span>
</a>
<a class="h-10 px-space-lg rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-lg flex items-center gap-space-xs transition-colors" href="#">
<span class="material-symbols-outlined text-[18px]">event_available</span>
<span>View Scheduled Events</span>
</a>
</div>
<!-- Policy Assurance Micro-Badge -->
<div class="mt-space-lg inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-success text-[16px]">verified_user</span>
<span>Free public participation is the default standard. No payment gateways or ticket pricing required.</span>
</div>
</div>
<!-- Bottom Summary Bar of the Table Box -->
<div class="bg-surface-container-low px-space-lg py-3 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>Showing 0 of 0 registered participants</span>
<div class="flex items-center gap-space-sm">
<span class="text-outline">Sync status: Live Lusaka Node</span>
<span class="inline-block w-1.5 h-1.5 rounded-full bg-success"></span>
</div>
</div>
</div>
<!-- Helpful Operational Context Accordion / Card -->
<div class="bg-surface-container-low p-space-md rounded-xl flex items-start gap-space-md">
<div class="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed flex-shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[20px]">info</span>
</div>
<div class="flex flex-col gap-1">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">How Community Registration Check-Ins Work</span>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              When residents sign up for Lusaka community events through the public portal, they receive a confirmation SMS with their registration code. On event morning, marshal teams can use this console on mobile tablets to verify names or search by Zambian mobile numbers (+260) instantly.
            </p>
</div>
</div>
</div>
<!-- Right Detail Slide-over / Inspector Drawer (4 columns on large screens) -->
<div class="lg:col-span-4 flex flex-col gap-space-md">
<!-- Inspector Panel Wrapper -->
<div class="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col sticky top-20">
<!-- Inspector Header -->
<div class="p-space-md bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-primary text-[20px]">badge</span>
<span class="font-title-sm text-title-sm text-on-surface font-bold">Registration Detail Inspector</span>
</div>
<span class="px-2 py-0.5 rounded-md bg-surface-container-highest font-label-sm text-label-sm text-outline">Empty</span>
</div>
<!-- Inspector Body / Empty Preview -->
<div class="p-space-lg flex flex-col items-center justify-center text-center py-space-xl">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-outline mb-space-md">
<span class="material-symbols-outlined text-[32px]">person_search</span>
</div>
<h3 class="font-title-sm text-title-sm text-on-surface font-semibold">No Participant Selected</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs max-w-xs leading-relaxed">
              Select a participant row to inspect registration timestamp, contact info, event details, and emergency contact information.
            </p>
<div class="w-full mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm text-left">
<div class="flex items-center justify-between text-outline font-label-sm">
<span>INSPECTOR CAPABILITIES</span>
<span class="material-symbols-outlined text-[14px]">tune</span>
</div>
<ul class="text-body-sm text-on-surface-variant space-y-1.5 pl-1">
<li class="flex items-center gap-2">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Physical check-in toggle</span>
</li>
<li class="flex items-center gap-2">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Direct WhatsApp &amp; Call link</span>
</li>
<li class="flex items-center gap-2">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>T-shirt / Kit size distribution info</span>
</li>
<li class="flex items-center gap-2">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Medical &amp; emergency contact</span>
</li>
</ul>
</div>
</div>
<!-- Active Event Context Footnote -->
<div class="p-space-md bg-surface-container-low flex items-center justify-between text-label-sm text-outline">
<span>Inspector v1.2</span>
<span>Awaiting active selection</span>
</div>
</div>
<!-- Quick Resources Card -->
<div class="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-sm">
<span class="font-label-sm uppercase tracking-wider text-outline font-semibold">Registration Settings</span>
<div class="flex flex-col gap-2">
<a class="p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container transition-colors flex items-center justify-between text-on-surface text-body-sm font-medium" href="#">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-[18px]">toggle_on</span>
<span>Auto-confirm public signups</span>
</div>
<span class="text-label-sm text-success font-semibold">Enabled</span>
</a>
<a class="p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container transition-colors flex items-center justify-between text-on-surface text-body-sm font-medium" href="#">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-secondary text-[18px]">sms</span>
<span>SMS confirmation gateways</span>
</div>
<span class="text-label-sm text-outline font-semibold">Zamtel / Airtel</span>
</a>
</div>
</div>
</div>
</div>
</div>
<!-- Inline Vanilla Interactive Logic -->

</div>`

export default function EventRegistrationsPage() {
  return (
    <div
      className="flex flex-col w-full pb-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
