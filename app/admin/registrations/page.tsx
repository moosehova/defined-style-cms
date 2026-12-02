export const dynamic = 'force-dynamic'

export default function EventRegistrationsPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Interactive & Layout Main Frame */}
<div className="px-margin-lg py-space-lg flex flex-col gap-space-lg max-w-[1440px] mx-auto w-full">
{/* Top Action / Header Utility Bar */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm text-outline font-label-sm uppercase tracking-wider">
<span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span>Community Operations &amp; Check-Ins</span>
<span>•</span>
<span className="text-primary font-semibold">Lusaka Hub</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Event Registrations</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Monitor participant registrations across free Aerobics Mania community sessions, road races, and fitness walks. Export participant data for on-the-ground check-ins.
        </p>
</div>
{/* Action Controls */}
<div className="flex items-center gap-space-sm flex-wrap self-start md:self-auto">
{/* Event Filter Selector */}
<div className="relative">
<button className="h-10 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg rounded-full flex items-center gap-space-xs transition-colors shadow-sm" id="eventDropdownBtn" type="button">
<span className="material-symbols-outlined text-[18px] text-primary">event</span>
<span id="selectedEventText">All Scheduled Events (0)</span>
<span className="material-symbols-outlined text-[18px] text-outline ml-1">expand_more</span>
</button>
<div className="hidden absolute right-0 mt-2 w-64 bg-surface-container-lowest rounded-xl shadow-xl z-30 p-2 border-0" id="eventDropdownMenu">
<div className="px-3 py-2 text-label-sm text-outline uppercase font-semibold">Scheduled Programs</div>
<div className="px-3 py-4 text-center text-body-sm text-on-surface-variant bg-surface-container-low rounded-lg">
              No published events active
            </div>
</div>
</div>
{/* Filter by Status Button */}
<div className="relative">
<button className="h-10 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg rounded-full flex items-center gap-space-xs transition-colors shadow-sm" id="statusDropdownBtn" type="button">
<span className="material-symbols-outlined text-[18px] text-secondary">tune</span>
<span>Filter Status</span>
<span className="material-symbols-outlined text-[18px] text-outline ml-1">expand_more</span>
</button>
<div className="hidden absolute right-0 mt-2 w-48 bg-surface-container-lowest rounded-xl shadow-xl z-30 p-1.5 border-0" id="statusDropdownMenu">
<button className="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface flex items-center justify-between">
<span>All Statuses</span>
<span className="material-symbols-outlined text-[16px] text-primary">check</span>
</button>
<button className="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface-variant flex items-center justify-between">
<span>Confirmed</span>
<span className="text-label-sm text-outline">0</span>
</button>
<button className="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface-variant flex items-center justify-between">
<span>Waitlist</span>
<span className="text-label-sm text-outline">0</span>
</button>
<button className="w-full text-left px-3 py-2 rounded-lg text-body-sm hover:bg-surface-container text-on-surface-variant flex items-center justify-between">
<span>Cancelled</span>
<span className="text-label-sm text-outline">0</span>
</button>
</div>
</div>
{/* Export CSV (Zero-state Awareness) */}
<button className="h-10 px-space-lg bg-surface-container-high text-outline cursor-not-allowed font-label-lg rounded-full flex items-center gap-space-xs transition-all shadow-none opacity-60" disabled title="No participant records available to export" type="button">
<span className="material-symbols-outlined text-[18px]">file_download</span>
<span>Export CSV</span>
</button>
</div>
</div>
{/* Top Metric Cards Grid (Zero Baseline M3 Surface Architecture) */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/* Metric 1: Total Registrations */}
<div className="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div className="flex items-center justify-between">
<span className="font-label-sm uppercase tracking-wider text-outline font-semibold">Total Registrations</span>
<div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">how_to_reg</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span className="font-label-md text-label-md text-outline">athletes</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">No registered participants yet</span>
</div>
<div className="w-full bg-surface-container-highest h-1 rounded-full mt- space-md overflow-hidden">
<div className="bg-primary h-full w-0"></div>
</div>
</div>
{/* Metric 2: Active Event Sessions */}
<div className="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div className="flex items-center justify-between">
<span className="font-label-sm uppercase tracking-wider text-outline font-semibold">Active Sessions</span>
<div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[20px]">calendar_month</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span className="font-label-md text-label-md text-outline">sessions</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">Awaiting scheduled events</span>
</div>
<div className="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
<div className="bg-secondary h-full w-0"></div>
</div>
</div>
{/* Metric 3: Live Check-In Rate */}
<div className="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div className="flex items-center justify-between">
<span className="font-label-sm uppercase tracking-wider text-outline font-semibold">Check-In Rate</span>
<div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-warning">
<span className="material-symbols-outlined text-[20px]">fact_check</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-outline">--%</span>
<span className="font-label-md text-label-md text-outline">ground attendance</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">Calculated during live sessions</span>
</div>
<div className="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
<div className="bg-warning h-full w-0"></div>
</div>
</div>
{/* Metric 4: Participation Model Policy */}
<div className="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden transition-all hover:bg-surface-container">
<div className="flex items-center justify-between">
<span className="font-label-sm uppercase tracking-wider text-outline font-semibold">Participation Model</span>
<div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-success">
<span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
</div>
</div>
<div className="mt-space-md flex flex-col">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-success">100% Free</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1">Default community access policy</span>
</div>
<div className="w-full bg-surface-container-highest h-1 rounded-full mt-space-md overflow-hidden">
<div className="bg-success h-full w-full"></div>
</div>
</div>
</div>
{/* Filter, Search & Segmented Navigation Strip */}
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col lg:flex-row gap-space-md items-stretch lg:items-center justify-between">
{/* Search Input with Zambian dialing code hint */}
<div className="relative flex-1 max-w-xl">
<span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input className="w-full bg-surface-container-low hover:bg-surface-container focus:bg-surface-container-lowest pl-11 pr-space-md py-2.5 rounded-xl font-body-sm text-body-sm text-on-surface placeholder:text-outline outline-none transition-all focus:ring-2 focus:ring-primary/20" id="participantSearchInput" placeholder="Search participant by name, phone (+260...), or email..." type="text" />
<button className="hidden absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1" id="clearSearchBtn">
<span className="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
{/* Status Filter Tabs / Chips */}
<div className="flex items-center gap-space-xs overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
<button className="px-space-md py-1.5 rounded-lg bg-secondary-container text-on-secondary-fixed font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>All</span>
<span className="px-1.5 py-0.5 rounded-full bg-surface-container-lowest text-on-surface text-label-sm font-bold">0</span>
</button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>Confirmed</span>
<span className="px-1.5 py-0.5 rounded-full bg-surface-container-low text-outline text-label-sm">0</span>
</button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>Waitlist</span>
<span className="px-1.5 py-0.5 rounded-full bg-surface-container-low text-outline text-label-sm">0</span>
</button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm flex items-center gap-1.5 transition-colors whitespace-nowrap" type="button">
<span>Cancelled</span>
<span className="px-1.5 py-0.5 rounded-full bg-surface-container-low text-outline text-label-sm">0</span>
</button>
</div>
</div>
{/* Main Workspace: Asymmetric Grid with Data View & Inspector Drawer */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
{/* Primary Data Area (8 columns on large screens) */}
<div className="lg:col-span-8 flex flex-col gap-space-md">
{/* Table Frame / Empty Canvas */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden min-h-[580px] flex flex-col justify-between">
{/* Mock Table Header (Gives realistic enterprise context) */}
<div className="bg-surface-container-low px-space-lg py-space-sm flex items-center text-outline font-label-sm uppercase tracking-wider">
<div className="w-10 flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">check_box_outline_blank</span>
</div>
<div className="flex-1 px-space-sm">Participant Name</div>
<div className="w-36 hidden sm:block px-space-sm">Contact (Zambia)</div>
<div className="w-32 hidden md:block px-space-sm">Session Type</div>
<div className="w-24 text-center px-space-sm">Status</div>
<div className="w-12 text-center">Action</div>
</div>
{/* Empty State Presentation Canvas */}
<div className="flex flex-col items-center justify-center py-space-xl px-space-lg text-center my-auto">
{/* Graphic Illustration Container */}
<div className="relative w-44 h-44 mb-space-lg flex items-center justify-center">
{/* Soft Blue Ambient Glow */}
<div className="absolute inset-0 bg-primary/10 rounded-full blur-xl transform scale-110"></div>
{/* Soft Blue Primary Graphic Disc */}
<div className="relative w-36 h-36 rounded-full bg-surface-container-low flex items-center justify-center shadow-inner">
{/* Ticket / Calendar Decorative Composition */}
<div className="relative w-24 h-24 bg-surface-container-lowest rounded-2xl shadow-md p-3 flex flex-col justify-between transform -rotate-3 hover:rotate-0 transition-transform duration-300">
<div className="flex items-center justify-between pb-1 bg-surface-container-high rounded-md px-1.5 py-1">
<span className="material-symbols-outlined text-primary text-[16px]">directions_run</span>
<span className="text-label-sm text-primary font-bold">DSF ZAMBIA</span>
</div>
{/* Dotted Divider Line */}
<div className="w-full flex items-center justify-between px-1">
<div className="w-2 h-2 rounded-full bg-surface-container-low -ml-3"></div>
<div className="flex-1 mx-1 border-t-2 border-dotted border-outline-variant"></div>
<div className="w-2 h-2 rounded-full bg-surface-container-low -mr-3"></div>
</div>
<div className="flex items-center justify-between text-outline">
<div className="flex flex-col items-start">
<span className="text-[9px] uppercase font-bold text-outline">Entry</span>
<span className="text-[11px] font-bold text-success leading-tight">FREE ACCESS</span>
</div>
<span className="material-symbols-outlined text-surface-tint text-[22px]">confirmation_number</span>
</div>
</div>
{/* Floating Accent Icon Badge */}
<div className="absolute -bottom-1 -right-1 w-11 h-11 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg">
<span className="material-symbols-outlined text-[20px]">how_to_reg</span>
</div>
</div>
</div>
{/* Empty State Typography */}
<h2 className="font-title-lg text-title-lg text-on-surface font-bold">No Event Registrations Found</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-space-xs">
              Participant registrations for Aerobics Mania and supported community road races will appear here once an event session is published and open for free public registration.
            </p>
{/* Quick Action Button Row */}
<div className="mt-space-lg flex flex-wrap items-center justify-center gap-space-sm">
<a className="h-10 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg flex items-center gap-space-xs shadow-md hover:shadow-lg transition-all" href="#">
<span className="material-symbols-outlined text-[18px]">add</span>
<span>Create Aerobics Session</span>
</a>
<a className="h-10 px-space-lg rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-lg flex items-center gap-space-xs transition-colors" href="#">
<span className="material-symbols-outlined text-[18px]">event_available</span>
<span>View Scheduled Events</span>
</a>
</div>
{/* Policy Assurance Micro-Badge */}
<div className="mt-space-lg inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-success text-[16px]">verified_user</span>
<span>Free public participation is the default standard. No payment gateways or ticket pricing required.</span>
</div>
</div>
{/* Bottom Summary Bar of the Table Box */}
<div className="bg-surface-container-low px-space-lg py-3 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>Showing 0 of 0 registered participants</span>
<div className="flex items-center gap-space-sm">
<span className="text-outline">Sync status: Live Lusaka Node</span>
<span className="inline-block w-1.5 h-1.5 rounded-full bg-success"></span>
</div>
</div>
</div>
{/* Helpful Operational Context Accordion / Card */}
<div className="bg-surface-container-low p-space-md rounded-xl flex items-start gap-space-md">
<div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed flex-shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[20px]">info</span>
</div>
<div className="flex flex-col gap-1">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">How Community Registration Check-Ins Work</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              When residents sign up for Lusaka community events through the public portal, they receive a confirmation SMS with their registration code. On event morning, marshal teams can use this console on mobile tablets to verify names or search by Zambian mobile numbers (+260) instantly.
            </p>
</div>
</div>
</div>
{/* Right Detail Slide-over / Inspector Drawer (4 columns on large screens) */}
<div className="lg:col-span-4 flex flex-col gap-space-md">
{/* Inspector Panel Wrapper */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col sticky top-20">
{/* Inspector Header */}
<div className="p-space-md bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">badge</span>
<span className="font-title-sm text-title-sm text-on-surface font-bold">Registration Detail Inspector</span>
</div>
<span className="px-2 py-0.5 rounded-md bg-surface-container-highest font-label-sm text-label-sm text-outline">Empty</span>
</div>
{/* Inspector Body / Empty Preview */}
<div className="p-space-lg flex flex-col items-center justify-center text-center py-space-xl">
<div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-outline mb-space-md">
<span className="material-symbols-outlined text-[32px]">person_search</span>
</div>
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold">No Participant Selected</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs max-w-xs leading-relaxed">
              Select a participant row to inspect registration timestamp, contact info, event details, and emergency contact information.
            </p>
<div className="w-full mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm text-left">
<div className="flex items-center justify-between text-outline font-label-sm">
<span>INSPECTOR CAPABILITIES</span>
<span className="material-symbols-outlined text-[14px]">tune</span>
</div>
<ul className="text-body-sm text-on-surface-variant space-y-1.5 pl-1">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Physical check-in toggle</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Direct WhatsApp &amp; Call link</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>T-shirt / Kit size distribution info</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Medical &amp; emergency contact</span>
</li>
</ul>
</div>
</div>
{/* Active Event Context Footnote */}
<div className="p-space-md bg-surface-container-low flex items-center justify-between text-label-sm text-outline">
<span>Inspector v1.2</span>
<span>Awaiting active selection</span>
</div>
</div>
{/* Quick Resources Card */}
<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-sm">
<span className="font-label-sm uppercase tracking-wider text-outline font-semibold">Registration Settings</span>
<div className="flex flex-col gap-2">
<a className="p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container transition-colors flex items-center justify-between text-on-surface text-body-sm font-medium" href="#">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[18px]">toggle_on</span>
<span>Auto-confirm public signups</span>
</div>
<span className="text-label-sm text-success font-semibold">Enabled</span>
</a>
<a className="p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container transition-colors flex items-center justify-between text-on-surface text-body-sm font-medium" href="#">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">sms</span>
<span>SMS confirmation gateways</span>
</div>
<span className="text-label-sm text-outline font-semibold">Zamtel / Airtel</span>
</a>
</div>
</div>
</div>
</div>
</div>
{/* Inline Vanilla Interactive Logic */}
<script>
    // Event Filter Dropdown Toggle
    const eventDropdownBtn = document.getElementById('eventDropdownBtn');
    const eventDropdownMenu = document.getElementById('eventDropdownMenu');
    if (eventDropdownBtn && eventDropdownMenu) {
      eventDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        eventDropdownMenu.classList.toggle('hidden');
        if (statusDropdownMenu) statusDropdownMenu.classList.add('hidden');
      });
    }

    // Status Filter Dropdown Toggle
    const statusDropdownBtn = document.getElementById('statusDropdownBtn');
    const statusDropdownMenu = document.getElementById('statusDropdownMenu');
    if (statusDropdownBtn && statusDropdownMenu) {
      statusDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        statusDropdownMenu.classList.toggle('hidden');
        if (eventDropdownMenu) eventDropdownMenu.classList.add('hidden');
      });
    }

    // Search input clear interaction
    const participantSearchInput = document.getElementById('participantSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    if (participantSearchInput && clearSearchBtn) {
      participantSearchInput.addEventListener('input', (e) => {
        if (e.target.value.length > 0) {
          clearSearchBtn.classList.remove('hidden');
        } else {
          clearSearchBtn.classList.add('hidden');
        }
      });
      clearSearchBtn.addEventListener('click', () => {
        participantSearchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        participantSearchInput.focus();
      });
    }

    // Close floating menus on external click
    document.addEventListener('click', () => {
      if (eventDropdownMenu && !eventDropdownMenu.classList.contains('hidden')) {
        eventDropdownMenu.classList.add('hidden');
      }
      if (statusDropdownMenu && !statusDropdownMenu.classList.contains('hidden')) {
        statusDropdownMenu.classList.add('hidden');
      }
    });
  </script>
</div>
    </div>
  )
}
