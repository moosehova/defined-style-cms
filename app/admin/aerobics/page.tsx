// @ts-nocheck
export const dynamic = 'force-dynamic'

const html = `<div class="flex flex-col w-full">
<!-- Dynamic Route Scripting for Sidebar Sync -->

<!-- Top Context Header Bar & Breadcrumb -->
<div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-xs text-on-surface-variant">
<span class="font-label-md text-label-md hover:text-primary transition-colors cursor-pointer">CMS Portal</span>
<span class="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
<span class="font-label-md text-label-md font-semibold text-on-surface">Aerobics Mania</span>
<span class="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
<span class="inline-flex items-center gap-space-xs px-space-xs py-0.5 rounded-full bg-surface-container-high font-label-sm text-label-sm text-on-surface-variant">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Live Sync Enabled
        </span>
</div>
<div class="flex items-baseline gap-space-sm">
<h1 class="font-headline-md text-headline-md font-semibold text-on-surface tracking-tight">Aerobics Mania Event &amp; Movement Management</h1>
<span class="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-medium">Community Program</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant max-w-3xl">
        Configure upcoming community mass aerobics sessions, monitor free participant registrations, manage historical archive editions, and update founder spotlight.
      </p>
</div>
<!-- Context Actions -->
<div class="flex items-center flex-wrap gap-space-sm self-start md:self-center">
<button class="h-10 px-space-md rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg flex items-center gap-space-xs transition-colors shadow-sm">
<span class="material-symbols-outlined text-[18px] text-primary">download</span>
<span>Export Registrations (CSV)</span>
</button>
<button class="h-10 px-space-lg rounded-full bg-primary-container text-on-primary hover:bg-primary font-label-lg text-label-lg flex items-center gap-space-xs transition-colors shadow-sm">
<span class="material-symbols-outlined text-[18px]">add_circle</span>
<span>+ Create Aerobics Session</span>
</button>
</div>
</div>
<!-- Key Metrics Summary Row (No borders, layered surfaces) -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
<!-- Metric 1 -->
<div class="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform hover:-translate-y-0.5">
<div class="flex items-center justify-between mb-space-xs">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Active Schedules</span>
<span class="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">event_upcoming</span>
</span>
</div>
<div class="flex items-baseline gap-space-xs">
<span class="font-headline-lg text-headline-lg font-bold text-on-surface">1</span>
<span class="font-label-md text-label-md text-primary font-semibold">Scheduled Event</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs flex items-center gap-1">
<span class="material-symbols-outlined text-success text-[16px]">check_circle</span> Next: Oct 2026 Lusaka
      </p>
<div class="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-primary/5 pointer-events-none"></div>
</div>
<!-- Metric 2 -->
<div class="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform hover:-translate-y-0.5">
<div class="flex items-center justify-between mb-space-xs">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Total Registrations</span>
<span class="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-fixed">
<span class="material-symbols-outlined text-[20px]">how_to_reg</span>
</span>
</div>
<div class="flex items-baseline gap-space-xs">
<span class="font-headline-lg text-headline-lg font-bold text-on-surface">3,420</span>
<span class="font-label-sm text-label-sm text-success font-semibold flex items-center">
<span class="material-symbols-outlined text-[14px]">arrow_upward</span> +14.2%
        </span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Across all 2025/2026 movements</p>
<div class="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-secondary/5 pointer-events-none"></div>
</div>
<!-- Metric 3 -->
<div class="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm transition-transform hover:-translate-y-0.5">
<div class="flex items-center justify-between mb-space-xs">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Avg Turnout Velocity</span>
<span class="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">groups</span>
</span>
</div>
<div class="flex items-baseline gap-space-xs">
<span class="font-headline-lg text-headline-lg font-bold text-on-surface">800+</span>
<span class="font-label-md text-label-md text-on-surface-variant">/ session</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">High communal adoption in Lusaka &amp; CB</p>
<div class="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-primary/5 pointer-events-none"></div>
</div>
<!-- Metric 4 -->
<div class="relative overflow-hidden rounded-xl bg-primary-container p-space-md shadow-sm transition-transform hover:-translate-y-0.5">
<div class="flex items-center justify-between mb-space-xs">
<span class="font-label-md text-label-md text-on-primary-container uppercase tracking-wider font-semibold">Access Policy</span>
<span class="w-9 h-9 rounded-full bg-surface-container-lowest/20 flex items-center justify-center text-on-primary">
<span class="material-symbols-outlined text-[20px]">volunteer_activism</span>
</span>
</div>
<div class="flex items-baseline gap-space-xs">
<span class="font-headline-lg text-headline-lg font-bold text-on-primary">100% Free</span>
</div>
<p class="font-body-sm text-body-sm text-on-primary-container mt-space-xs">Community Wellness Default Sponsorship</p>
<div class="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-surface-container-lowest/10 pointer-events-none"></div>
</div>
</div>
<!-- Tab Switcher Navigation -->
<div class="flex items-center gap-space-sm p-1.5 rounded-2xl bg-surface-container-low mb-space-lg max-w-fit shadow-sm overflow-x-auto">
<button class="h-9 px-space-md rounded-xl font-label-lg text-label-lg bg-surface-container-lowest text-primary font-semibold shadow-sm transition-all flex items-center gap-space-xs" id="tab-btn-upcoming">
<span class="material-symbols-outlined text-[18px]">sports_gymnastics</span>
<span>Upcoming &amp; Active Sessions</span>
<span class="px-2 py-0.2 rounded-full bg-primary text-on-primary text-[11px] font-bold">1</span>
</button>
<button class="h-9 px-space-md rounded-xl font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-space-xs" id="tab-btn-roster">
<span class="material-symbols-outlined text-[18px]">format_list_bulleted</span>
<span>Participant Registrations Roster</span>
<span class="px-2 py-0.2 rounded-full bg-surface-container-high text-on-surface-variant text-[11px]">842</span>
</button>
<button class="h-9 px-space-md rounded-xl font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-space-xs" id="tab-btn-archive">
<span class="material-symbols-outlined text-[18px]">history_edu</span>
<span>Historical Archive Editions</span>
</button>
<button class="h-9 px-space-md rounded-xl font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-space-xs" id="tab-btn-settings">
<span class="material-symbols-outlined text-[18px]">tune</span>
<span>Movement Settings</span>
</button>
</div>
<!-- TAB CONTENT 1: UPCOMING & ROSTER SPLIT VIEW -->
<div class="flex flex-col gap-space-xl" id="tab-content-upcoming">
<div class="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
<!-- Left Column: Featured Event Card & Quick Actions (7 Cols) -->
<div class="xl:col-span-7 flex flex-col gap-space-lg">
<!-- Primary Event Card -->
<div class="rounded-2xl bg-surface-container-low shadow-sm overflow-hidden flex flex-col">
<!-- Card Image Header -->
<div class="relative h-64 w-full bg-surface-container-highest overflow-hidden">
<img class="w-full h-full object-cover" data-alt="High-energy mass outdoor aerobics fitness crowd at OYDC Zambia Stadium in Lusaka with dynamic Zambian fitness instructors leading energetic morning workout under bright warm daylight, thousands jumping in unison, branded royal blue and white banners visible." src="/placeholder.jpg">
<div class="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/30 to-transparent"></div>
<div class="absolute top-space-md left-space-md flex flex-wrap gap-space-xs">
<span class="px-space-sm py-1 rounded-full bg-success text-on-tertiary font-label-sm text-label-sm font-semibold flex items-center gap-1 shadow-sm">
<span class="w-2 h-2 rounded-full bg-surface-container-lowest animate-pulse"></span> Registration Open (Free)
              </span>
<span class="px-space-sm py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur text-primary font-label-sm text-label-sm font-bold shadow-sm">
                Quarterly Mega Rally
              </span>
</div>
<div class="absolute bottom-space-md left-space-md right-space-md">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim font-bold">Session Code: DSF-AM-2026-Q4</span>
<h2 class="font-headline-md text-headline-md font-bold text-on-tertiary leading-tight">Lusaka Independence Mass Aerobics 2026</h2>
</div>
</div>
<!-- Card Body Details -->
<div class="p-space-lg flex flex-col gap-space-md bg-surface-container-low">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div class="flex items-start gap-space-sm p-space-sm rounded-xl bg-surface-container">
<div class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined">stadium</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm text-on-surface-variant font-medium">Designated Venue</span>
<span class="font-title-sm text-title-sm text-on-surface font-semibold truncate">OYDC Zambia Sports Complex</span>
<span class="font-body-sm text-body-sm text-outline">Great North Rd, Lusaka</span>
</div>
</div>
<div class="flex items-start gap-space-sm p-space-sm rounded-xl bg-surface-container">
<div class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined">schedule</span>
</div>
<div class="flex flex-col min-w-0">
<span class="font-label-sm text-label-sm text-on-surface-variant font-medium">Session Timestamp</span>
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Sat, 24 Oct 2026</span>
<span class="font-body-sm text-body-sm text-outline">06:30 - 10:00 CAT (Morning Session)</span>
</div>
</div>
</div>
<!-- Capacity Gauge / Metric Progress -->
<div class="p-space-md rounded-xl bg-surface-container flex flex-col gap-space-xs">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-xs">
<span class="font-label-lg text-label-lg font-semibold text-on-surface">Registration Capacity</span>
<span class="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold">84% Full</span>
</div>
<span class="font-label-md text-label-md text-on-surface-variant font-medium">
<strong class="text-on-surface font-bold">842</strong> / 1,000 Capacity Limit
                </span>
</div>
<!-- Progress Bar -->
<div class="w-full h-3 rounded-full bg-surface-container-highest overflow-hidden">
<div class="h-full bg-primary-container rounded-full transition-all duration-500" style="width: 84.2%;"></div>
</div>
<div class="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant pt-1">
<span>158 Free Registrations Remaining</span>
<span class="text-success font-semibold flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]">bolt</span> Viral Surge: +82 registered today
                </span>
</div>
</div>
<!-- Key Program Instructors & Modules -->
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-high/60 flex-wrap gap-space-sm">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm font-semibold text-on-surface-variant uppercase">Instructors Assigned:</span>
<div class="flex -space-x-2">
<div class="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold ring-2 ring-surface">MM</div>
<div class="w-8 h-8 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm flex items-center justify-center font-bold ring-2 ring-surface">CK</div>
<div class="w-8 h-8 rounded-full bg-tertiary text-on-tertiary font-label-sm text-label-sm flex items-center justify-center font-bold ring-2 ring-surface">PL</div>
</div>
<span class="font-body-sm text-body-sm text-on-surface">Makungo M. + 4 Guest Trainers</span>
</div>
<span class="font-label-sm text-label-sm text-outline font-medium">Includes: Step, Zumba &amp; HIIT Core</span>
</div>
<!-- Action Buttons Grid -->
<div class="pt-space-xs flex flex-wrap items-center gap-space-sm">
<button class="h-10 px-space-md rounded-full bg-surface-container-highest hover:bg-surface-variant text-on-surface font-label-lg text-label-lg flex items-center gap-space-xs transition-colors">
<span class="material-symbols-outlined text-[18px]">edit</span>
<span>Edit Details</span>
</button>
<button class="h-10 px-space-md rounded-full bg-secondary-container hover:bg-surface-variant text-on-secondary-fixed font-label-lg text-label-lg flex items-center gap-space-xs transition-colors">
<span class="material-symbols-outlined text-[18px]">group</span>
<span>Manage Roster (842)</span>
</button>
<button class="h-10 px-space-md rounded-full bg-surface-container hover:bg-error-container hover:text-on-error-container text-on-surface-variant font-label-lg text-label-lg flex items-center gap-space-xs transition-colors">
<span class="material-symbols-outlined text-[18px]">lock_clock</span>
<span>Close Registration</span>
</button>
<button class="h-10 px-space-md rounded-full bg-surface-container hover:bg-success/15 hover:text-success text-on-surface-variant font-label-lg text-label-lg flex items-center gap-space-xs transition-colors ml-auto">
<span class="material-symbols-outlined text-[18px]">verified</span>
<span>Mark Completed</span>
</button>
</div>
</div>
</div>
<!-- Inline Empty State Box for Next Session Creation -->
<div class="rounded-2xl bg-surface-container-low p-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-sm">
<div class="flex items-center gap-space-md">
<div class="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-[26px]">calendar_add_on</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md font-semibold text-on-surface">Schedule Q4 Regional Activation</span>
<p class="font-body-sm text-body-sm text-on-surface-variant">Planning Copperbelt or Livingstone mass aerobic tours? Setup next session slot now to announce on live portal.</p>
</div>
</div>
<button class="h-10 px-space-lg rounded-full bg-primary-container text-on-primary hover:bg-primary font-label-lg text-label-lg flex items-center gap-space-xs shrink-0 transition-colors shadow-sm">
<span class="material-symbols-outlined text-[18px]">add</span>
<span>Configure Session</span>
</button>
</div>
</div>
<!-- Right Column: Registration Roster Quick-View & Interactive Filter (5 Cols) -->
<div class="xl:col-span-5 flex flex-col gap-space-md bg-surface-container-low p-space-md sm:p-space-lg rounded-2xl shadow-sm">
<div class="flex items-center justify-between flex-wrap gap-space-xs pb-space-xs">
<div>
<h3 class="font-title-md text-title-md font-bold text-on-surface">Live Registrations Feed</h3>
<p class="font-label-sm text-label-sm text-on-surface-variant">Real-time Zambia signups via Web Portal &amp; USSD</p>
</div>
<button class="h-8 px-space-sm rounded-full bg-secondary-container hover:bg-surface-variant text-on-secondary-fixed font-label-sm text-label-sm flex items-center gap-1 font-semibold transition-colors">
<span class="material-symbols-outlined text-[16px]">file_download</span>
<span>Export CSV</span>
</button>
</div>
<!-- Filter Controls -->
<div class="flex flex-col sm:flex-row items-center gap-space-xs">
<div class="relative w-full">
<span class="material-symbols-outlined text-[18px] text-outline absolute left-3 top-2.5">search</span>
<input class="w-full pl-9 pr-3 py-2 rounded-xl bg-surface-container text-on-surface font-body-sm text-body-sm outline-none placeholder:text-outline focus:bg-surface-container-lowest transition-colors" id="roster-search" placeholder="Search participant, phone, NRC..." type="text">
</div>
<select class="w-full sm:w-auto h-9 px-space-sm rounded-xl bg-surface-container text-on-surface font-label-md text-label-md outline-none cursor-pointer" id="province-filter">
<option value="ALL">All Locations</option>
<option value="Lusaka">Lusaka Province</option>
<option value="Copperbelt">Copperbelt</option>
<option value="Southern">Southern</option>
<option value="Central">Central</option>
</select>
</div>
<!-- Table Container -->
<!-- Mobile Participant Cards (md:hidden) -->
<div class="md:hidden flex flex-col divide-y divide-surface-container-highest rounded-xl bg-surface-container overflow-hidden">
<div class="p-space-sm flex flex-col gap-2">
<div class="flex items-center justify-between py-1.5 px-1">
<div class="flex flex-col"><span class="font-label-md text-label-md text-on-surface font-semibold">Chileshe Mwewa</span><span class="font-label-sm text-label-sm text-outline">Lusaka • Woodlands Gym</span></div>
<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span><button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary"><span class="material-symbols-outlined text-[18px]">visibility</span></button></div>
</div>
<div class="flex items-center gap-2 text-label-sm font-label-sm text-outline px-1"><span class="material-symbols-outlined text-[14px]">phone</span><span>+260 97 741 8920</span><span class="text-outline">•</span><span>chileshe.m@zamtel.zm</span></div>
</div>
<div class="p-space-sm flex flex-col gap-2">
<div class="flex items-center justify-between py-1.5 px-1">
<div class="flex flex-col"><span class="font-label-md text-label-md text-on-surface font-semibold">Mutale Nkonde</span><span class="font-label-sm text-label-sm text-outline">Lusaka • Independent</span></div>
<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span><button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary"><span class="material-symbols-outlined text-[18px]">visibility</span></button></div>
</div>
<div class="flex items-center gap-2 text-label-sm font-label-sm text-outline px-1"><span class="material-symbols-outlined text-[14px]">phone</span><span>+260 96 612 0044</span><span class="text-outline">•</span><span>mnkonde@gmail.com</span></div>
</div>
<div class="p-space-sm flex flex-col gap-2">
<div class="flex items-center justify-between py-1.5 px-1">
<div class="flex flex-col"><span class="font-label-md text-label-md text-on-surface font-semibold">Kabwe Bwalya</span><span class="font-label-sm text-label-sm text-outline">Copperbelt • Ndola Run Club</span></div>
<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span><button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary"><span class="material-symbols-outlined text-[18px]">visibility</span></button></div>
</div>
<div class="flex items-center gap-2 text-label-sm font-label-sm text-outline px-1"><span class="material-symbols-outlined text-[14px]">phone</span><span>+260 95 588 3192</span><span class="text-outline">•</span><span>kabwe.b@outlook.com</span></div>
</div>
<div class="p-space-sm flex flex-col gap-2">
<div class="flex items-center justify-between py-1.5 px-1">
<div class="flex flex-col"><span class="font-label-md text-label-md text-on-surface font-semibold">Thandiwe Zulu</span><span class="font-label-sm text-label-sm text-outline">Lusaka • Rhodes Park Club</span></div>
<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span><button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary"><span class="material-symbols-outlined text-[18px]">visibility</span></button></div>
</div>
<div class="flex items-center gap-2 text-label-sm font-label-sm text-outline px-1"><span class="material-symbols-outlined text-[14px]">phone</span><span>+260 97 329 1104</span><span class="text-outline">•</span><span>tzulu@mtn.zm</span></div>
</div>
<div class="p-space-sm flex flex-col gap-2">
<div class="flex items-center justify-between py-1.5 px-1">
<div class="flex flex-col"><span class="font-label-md text-label-md text-on-surface font-semibold">Lombe Sinkala</span><span class="font-label-sm text-label-sm text-outline">Lusaka • UNZA Wellness</span></div>
<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span><button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary"><span class="material-symbols-outlined text-[18px]">visibility</span></button></div>
</div>
</div>
</div>
<div class="hidden md:block overflow-x-auto rounded-xl bg-surface-container">
<table class="w-full text-left font-body-sm text-body-sm">
<thead class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
<tr>
<th class="py-2.5 px-3">Participant</th>
<th class="py-2.5 px-3">Contact</th>
<th class="py-2.5 px-3">Status</th>
<th class="py-2.5 px-3 text-right">Action</th>
</tr>
</thead>
<tbody class="text-on-surface" id="roster-table-body">
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-semibold text-on-surface">Chileshe Mwewa</span>
<span class="font-label-sm text-label-sm text-outline">Lusaka • Woodlands Gym</span>
</div>
</td>
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm">+260 97 741 8920</span>
<span class="font-body-sm text-body-sm text-outline truncate max-w-[130px]">chileshe.m@zamtel.zm</span>
</div>
</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                  </span>
</td>
<td class="py-3 px-3 text-right">
<button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-semibold text-on-surface">Mutale Nkonde</span>
<span class="font-label-sm text-label-sm text-outline">Lusaka • Independent</span>
</div>
</td>
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm">+260 96 612 0044</span>
<span class="font-body-sm text-body-sm text-outline truncate max-w-[130px]">mnkonde@gmail.com</span>
</div>
</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                  </span>
</td>
<td class="py-3 px-3 text-right">
<button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-semibold text-on-surface">Kabwe Bwalya</span>
<span class="font-label-sm text-label-sm text-outline">Copperbelt • Ndola Run Club</span>
</div>
</td>
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm">+260 95 588 3192</span>
<span class="font-body-sm text-body-sm text-outline truncate max-w-[130px]">kabwe.b@outlook.com</span>
</div>
</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                  </span>
</td>
<td class="py-3 px-3 text-right">
<button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-semibold text-on-surface">Thandiwe Zulu</span>
<span class="font-label-sm text-label-sm text-outline">Lusaka • Rhodes Park Club</span>
</div>
</td>
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm">+260 97 329 1104</span>
<span class="font-body-sm text-body-sm text-outline truncate max-w-[130px]">tzulu@mtn.zm</span>
</div>
</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                  </span>
</td>
<td class="py-3 px-3 text-right">
<button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-semibold text-on-surface">Lombe Sinkala</span>
<span class="font-label-sm text-label-sm text-outline">Lusaka • UNZA Wellness</span>
</div>
</td>
<td class="py-3 px-3">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm">+260 77 091 4328</span>
<span class="font-body-sm text-body-sm text-outline truncate max-w-[130px]">lombesinkala@gmail.com</span>
</div>
</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                  </span>
</td>
<td class="py-3 px-3 text-right">
<button class="p-1 rounded-lg hover:bg-surface-container-highest text-primary">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination & Summary Footer -->
<div class="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-space-xs">
<span>Showing 1-5 of 842 records</span>
<div class="flex items-center gap-1">
<button class="w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-outline">
<span class="material-symbols-outlined text-[18px]">chevron_left</span>
</button>
<span class="px-2 font-semibold text-on-surface">Page 1 of 169</span>
<button class="w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[18px]">chevron_right</span>
</button>
</div>
</div>
<!-- Live Sync Metric pill -->
<div class="mt-space-xs p-space-sm rounded-xl bg-surface-container flex items-center justify-between">
<div class="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-primary text-[18px]">qr_code_scanner</span>
<span>Check-in QR desk active for Lusaka gate scanners</span>
</div>
<button class="font-label-sm text-label-sm font-bold text-primary hover:underline">Download QR Pack</button>
</div>
</div>
</div>
<!-- Section: Historical Editions Archive -->
<div class="flex flex-col gap-space-md">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
<div>
<h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Historical Editions Archive</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Archived mass community fitness records, media coverage counts, and post-event impact reports.</p>
</div>
<button class="h-9 px-space-md rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-space-xs self-start sm:self-auto shadow-sm">
<span class="material-symbols-outlined text-[18px]">filter_list</span>
<span>Filter by Year</span>
</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
<!-- Edition 1: 2024 Independence Community Session -->
<div class="rounded-2xl bg-surface-container-low overflow-hidden shadow-sm flex flex-col group transition-all hover:-translate-y-1">
<div class="relative h-44 w-full bg-surface-container-highest overflow-hidden">
<img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Thousands of Zambian participants doing synchronized aerobics steps on open grass field in Lusaka National Heroes Stadium with sunny sky and colorful sports apparel." src="/placeholder.jpg">
<div class="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-inverse-surface/80 backdrop-blur text-inverse-on-surface font-label-sm text-label-sm font-semibold">
              Archived Edition
            </span>
<div class="absolute bottom-3 left-3 right-3 text-on-tertiary">
<span class="font-label-sm text-label-sm text-primary-fixed font-bold">24 Oct 2024</span>
<h3 class="font-title-md text-title-md font-bold leading-snug">2024 Independence Community Session</h3>
</div>
</div>
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-low flex-1 justify-between">
<div class="grid grid-cols-2 gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<div class="flex items-center gap-1.5 p-2 rounded-lg bg-surface-container">
<span class="material-symbols-outlined text-primary text-[18px]">groups</span>
<span><strong>1,240</strong> Attendees</span>
</div>
<div class="flex items-center gap-1.5 p-2 rounded-lg bg-surface-container">
<span class="material-symbols-outlined text-primary text-[18px]">photo_library</span>
<span><strong>168</strong> Photos</span>
</div>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant">Conducted at Heroes Stadium. Featured national fitness influencers and complimentary health screenings by MoH Zambia.</p>
<div class="pt-space-xs flex items-center justify-between">
<span class="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">check</span> Report Published
              </span>
<button class="h-9 px-space-md rounded-full bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold transition-colors">
                Edit Highlights
              </button>
</div>
</div>
</div>
<!-- Edition 2: 2023 Copperbelt Stadium Rally -->
<div class="rounded-2xl bg-surface-container-low overflow-hidden shadow-sm flex flex-col group transition-all hover:-translate-y-1">
<div class="relative h-44 w-full bg-surface-container-highest overflow-hidden">
<img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Aerobics workout session in Levy Mwanawasa Stadium in Ndola Copperbelt Zambia with morning sun casting dramatic shadows across massive energized energetic crowd." src="/placeholder.jpg">
<div class="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-inverse-surface/80 backdrop-blur text-inverse-on-surface font-label-sm text-label-sm font-semibold">
              Archived Edition
            </span>
<div class="absolute bottom-3 left-3 right-3 text-on-tertiary">
<span class="font-label-sm text-label-sm text-primary-fixed font-bold">18 Nov 2023</span>
<h3 class="font-title-md text-title-md font-bold leading-snug">2023 Copperbelt Stadium Rally</h3>
</div>
</div>
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-low flex-1 justify-between">
<div class="grid grid-cols-2 gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<div class="flex items-center gap-1.5 p-2 rounded-lg bg-surface-container">
<span class="material-symbols-outlined text-primary text-[18px]">groups</span>
<span><strong>910</strong> Attendees</span>
</div>
<div class="flex items-center gap-1.5 p-2 rounded-lg bg-surface-container">
<span class="material-symbols-outlined text-primary text-[18px]">photo_library</span>
<span><strong>142</strong> Photos</span>
</div>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant">Ndola tour stop united 14 mining fitness groups for a 3-hour non-stop cardio endurance routine led by Makungo Muyembe.</p>
<div class="pt-space-xs flex items-center justify-between">
<span class="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">check</span> Report Published
              </span>
<button class="h-9 px-space-md rounded-full bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold transition-colors">
                Edit Highlights
              </button>
</div>
</div>
</div>
<!-- Edition 3: 2022 Post-Pandemic Reunion -->
<div class="rounded-2xl bg-surface-container-low overflow-hidden shadow-sm flex flex-col group transition-all hover:-translate-y-1">
<div class="relative h-44 w-full bg-surface-container-highest overflow-hidden">
<img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Outdoor athletic track in Lusaka Zambia filled with happy fitness members dancing and stretching together with stage sound system and banners." src="/placeholder.jpg">
<div class="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-inverse-surface/80 backdrop-blur text-inverse-on-surface font-label-sm text-label-sm font-semibold">
              Archived Edition
            </span>
<div class="absolute bottom-3 left-3 right-3 text-on-tertiary">
<span class="font-label-sm text-label-sm text-primary-fixed font-bold">10 Sep 2022</span>
<h3 class="font-title-md text-title-md font-bold leading-snug">2022 Post-Pandemic Reunion</h3>
</div>
</div>
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-low flex-1 justify-between">
<div class="grid grid-cols-2 gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<div class="flex items-center gap-1.5 p-2 rounded-lg bg-surface-container">
<span class="material-symbols-outlined text-primary text-[18px]">groups</span>
<span><strong>730</strong> Attendees</span>
</div>
<div class="flex items-center gap-1.5 p-2 rounded-lg bg-surface-container">
<span class="material-symbols-outlined text-primary text-[18px]">photo_library</span>
<span><strong>94</strong> Photos</span>
</div>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant">The seminal relaunch session marking safe open-air community recreation returning to Lusaka showgrounds.</p>
<div class="pt-space-xs flex items-center justify-between">
<span class="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">check</span> Report Published
              </span>
<button class="h-9 px-space-md rounded-full bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold transition-colors">
                Edit Highlights
              </button>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- TAB CONTENT 2: COMPLETE PARTICIPANT ROSTER VIEW (Hidden initially or toggled) -->
<div class="hidden flex flex-col gap-space-md" id="tab-content-roster">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-lg rounded-2xl bg-surface-container-low shadow-sm">
<div class="flex flex-col">
<h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Participant Registrations Roster</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Search, filter, confirm, and verify registrations across all Zambian regions for 2026 sessions.</p>
</div>
<div class="flex items-center gap-space-xs">
<button class="h-10 px-space-md rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[18px]">file_download</span>
<span>Download All Registered (842)</span>
</button>
</div>
</div>
<div class="p-space-lg rounded-2xl bg-surface-container-low shadow-sm">
<div class="flex flex-wrap items-center justify-between gap-space-md mb-space-md">
<div class="flex items-center gap-space-sm flex-1 min-w-[280px]">
<div class="relative w-full">
<span class="material-symbols-outlined text-[20px] text-outline absolute left-3 top-3">search</span>
<input class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-md text-body-md outline-none" placeholder="Search by name, phone number, national NRC, or club..." type="text">
</div>
</div>
<div class="flex items-center gap-space-xs">
<span class="font-label-md text-label-md text-on-surface-variant font-semibold">Status:</span>
<select class="h-10 px-space-md rounded-xl bg-surface-container text-on-surface font-label-md text-label-md outline-none">
<option>All Statuses</option>
<option>Confirmed (Free Ticket)</option>
<option>VIP / Corporate Guest</option>
<option>Checked In</option>
</select>
</div>
</div>
<!-- Mobile Ticket Cards (md:hidden) -->
<div class="md:hidden flex flex-col divide-y divide-surface-container-highest rounded-xl bg-surface-container overflow-hidden">
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between"><span class="font-mono text-primary font-semibold font-label-md text-label-md">#AM26-0842</span><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span></div>
<div class="flex flex-col gap-0.5"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Chileshe Mwewa</span><span class="font-label-sm text-label-sm text-outline">Lusaka (Woodlands) • Today, 09:14 CAT</span></div>
<div class="flex items-center gap-space-md text-label-sm font-label-sm text-outline"><span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">phone</span>+260 97 741 8920</span><span>chileshe.m@zamtel.zm</span></div>
<div class="self-end"><button class="p-1 text-primary hover:bg-surface-container-highest rounded-lg"><span class="material-symbols-outlined text-[18px]">more_vert</span></button></div>
</div>
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between"><span class="font-mono text-primary font-semibold font-label-md text-label-md">#AM26-0841</span><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span></div>
<div class="flex flex-col gap-0.5"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Mutale Nkonde</span><span class="font-label-sm text-label-sm text-outline">Lusaka (Kabulonga) • Today, 08:52 CAT</span></div>
<div class="flex items-center gap-space-md text-label-sm font-label-sm text-outline"><span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">phone</span>+260 96 612 0044</span><span>mnkonde@gmail.com</span></div>
<div class="self-end"><button class="p-1 text-primary hover:bg-surface-container-highest rounded-lg"><span class="material-symbols-outlined text-[18px]">more_vert</span></button></div>
</div>
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between"><span class="font-mono text-primary font-semibold font-label-md text-label-md">#AM26-0840</span><span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>Confirmed</span></div>
<div class="flex flex-col gap-0.5"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Kabwe Bwalya</span><span class="font-label-sm text-label-sm text-outline">Ndola (Copperbelt) • Yesterday, 21:04 CAT</span></div>
<div class="flex items-center gap-space-md text-label-sm font-label-sm text-outline"><span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">phone</span>+260 95 588 3192</span><span>kabwe.b@outlook.com</span></div>
<div class="self-end"><button class="p-1 text-primary hover:bg-surface-container-highest rounded-lg"><span class="material-symbols-outlined text-[18px]">more_vert</span></button></div>
</div>
</div>
<div class="hidden md:block overflow-x-auto rounded-xl bg-surface-container">
<table class="w-full text-left font-body-sm text-body-sm">
<thead class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
<tr>
<th class="py-3 px-4">Ticket ID</th>
<th class="py-3 px-4">Full Name</th>
<th class="py-3 px-4">Contact Phone</th>
<th class="py-3 px-4">Email Address</th>
<th class="py-3 px-4">Region / City</th>
<th class="py-3 px-4">Registration Time</th>
<th class="py-3 px-4">Status</th>
<th class="py-3 px-4 text-right">Actions</th>
</tr>
</thead>
<tbody class="text-on-surface">
<tr class="hover:bg-surface-container-high/50 transition-colors">
<td class="py-3.5 px-4 font-mono text-primary font-semibold">#AM26-0842</td>
<td class="py-3.5 px-4 font-semibold">Chileshe Mwewa</td>
<td class="py-3.5 px-4">+260 97 741 8920</td>
<td class="py-3.5 px-4">chileshe.m@zamtel.zm</td>
<td class="py-3.5 px-4">Lusaka (Woodlands)</td>
<td class="py-3.5 px-4 text-on-surface-variant">Today, 09:14 CAT</td>
<td class="py-3.5 px-4">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                </span>
</td>
<td class="py-3.5 px-4 text-right">
<button class="p-1 text-primary hover:bg-surface-container-highest rounded-lg"><span class="material-symbols-outlined text-[18px]">more_vert</span></button>
</td>
</tr>
<tr class="hover:bg-surface-container-high/50 transition-colors">
<td class="py-3.5 px-4 font-mono text-primary font-semibold">#AM26-0841</td>
<td class="py-3.5 px-4 font-semibold">Mutale Nkonde</td>
<td class="py-3.5 px-4">+260 96 612 0044</td>
<td class="py-3.5 px-4">mnkonde@gmail.com</td>
<td class="py-3.5 px-4">Lusaka (Kabulonga)</td>
<td class="py-3.5 px-4 text-on-surface-variant">Today, 08:52 CAT</td>
<td class="py-3.5 px-4">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                </span>
</td>
<td class="py-3.5 px-4 text-right">
<button class="p-1 text-primary hover:bg-surface-container-highest rounded-lg"><span class="material-symbols-outlined text-[18px]">more_vert</span></button>
</td>
</tr>
<tr class="hover:bg-surface-container-high/50 transition-colors">
<td class="py-3.5 px-4 font-mono text-primary font-semibold">#AM26-0840</td>
<td class="py-3.5 px-4 font-semibold">Kabwe Bwalya</td>
<td class="py-3.5 px-4">+260 95 588 3192</td>
<td class="py-3.5 px-4">kabwe.b@outlook.com</td>
<td class="py-3.5 px-4">Ndola (Copperbelt)</td>
<td class="py-3.5 px-4 text-on-surface-variant">Yesterday, 21:04 CAT</td>
<td class="py-3.5 px-4">
<span class="px-2 py-0.5 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-semibold inline-flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> Confirmed
                </span>
</td>
<td class="py-3.5 px-4 text-right">
<button class="p-1 text-primary hover:bg-surface-container-highest rounded-lg"><span class="material-symbols-outlined text-[18px]">more_vert</span></button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<!-- TAB CONTENT 3: HISTORICAL EDITIONS ARCHIVE FULL (Controlled via switcher) -->
<div class="hidden flex flex-col gap-space-lg" id="tab-content-archive">
<div class="p-space-lg rounded-2xl bg-surface-container-low shadow-sm">
<div class="flex items-center justify-between mb-space-md">
<div>
<h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Archived Media, Attendance &amp; Photos</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Review records from past national fitness festivals and update highlight albums shown on public Defined Style site.</p>
</div>
<button class="h-10 px-space-md rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[18px]">add_photo_alternate</span>
<span>Add Historical Edition</span>
</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div class="p-space-md rounded-xl bg-surface-container flex items-center gap-space-md">
<div class="w-16 h-16 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-[32px]">photo_album</span>
</div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm font-bold text-on-surface">Cloud Gallery Sync</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">404 high-resolution photos published on DefinedStyleFitness.com/aerobics-mania</span>
</div>
</div>
<div class="p-space-md rounded-xl bg-surface-container flex items-center gap-space-md">
<div class="w-16 h-16 rounded-xl bg-surface-container-highest flex items-center justify-center text-success shrink-0">
<span class="material-symbols-outlined text-[32px]">public</span>
</div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm font-bold text-on-surface">Free Community Impact</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Over 2,880 historical Zambian participants engaged across 3 completed editions.</span>
</div>
</div>
</div>
</div>
</div>
<!-- TAB CONTENT 4: MOVEMENT SETTINGS -->
<div class="hidden flex flex-col gap-space-lg" id="tab-content-settings">
<div class="p-space-lg rounded-2xl bg-surface-container-low shadow-sm max-w-3xl flex flex-col gap-space-md">
<div>
<h2 class="font-headline-sm text-headline-sm font-bold text-on-surface">Aerobics Mania Policy &amp; Registration Defaults</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Set default capacities, waiver forms, and auto-reply SMS templates for Zambian attendees.</p>
</div>
<div class="flex flex-col gap-space-sm pt-space-xs">
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container">
<div class="flex flex-col">
<span class="font-label-lg text-label-lg font-semibold text-on-surface">Auto-Confirmation SMS (Zambia Network Gateways)</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Send free SMS confirmation code via Airtel, MTN and Zamtel upon registration</span>
</div>
<input checked class="w-5 h-5 accent-primary cursor-pointer" type="checkbox">
</div>
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container">
<div class="flex flex-col">
<span class="font-label-lg text-label-lg font-semibold text-on-surface">Default Free Attendance Model</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Keep public admission free, supported by corporate sponsors &amp; portal partners</span>
</div>
<input checked class="w-5 h-5 accent-primary cursor-pointer" type="checkbox">
</div>
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container">
<div class="flex flex-col">
<span class="font-label-lg text-label-lg font-semibold text-on-surface">Compulsory Health Waiver Checkbox</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Require attendees to acknowledge physical readiness before receiving QR badge</span>
</div>
<input checked class="w-5 h-5 accent-primary cursor-pointer" type="checkbox">
</div>
</div>
<div class="pt-space-sm flex justify-end">
<button class="h-10 px-space-lg rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg">Save Movement Defaults</button>
</div>
</div>
</div>
<!-- CREATE / SCHEDULE EVENT MODAL DIALOG -->
<div class="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm hidden items-center justify-center p-space-md" id="create-event-modal">
<div class="bg-surface-container-lowest w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden flex flex-col">
<!-- Modal Header -->
<div class="p-space-lg bg-surface-container-high flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<span class="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
<span class="material-symbols-outlined">add_task</span>
</span>
<div class="flex flex-col">
<h3 class="font-title-lg text-title-lg font-bold text-on-surface">Configure Aerobics Session</h3>
<span class="font-label-sm text-label-sm text-on-surface-variant">Create or update community mass workout session</span>
</div>
</div>
<button class="p-1 rounded-full text-outline hover:text-on-surface hover:bg-surface-container-highest">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<!-- Modal Form Body -->
<form class="p-space-lg flex flex-col gap-space-md">
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md font-semibold text-on-surface">Event / Session Title *</label>
<input class="px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-low transition-colors" placeholder="e.g. Copperbelt Mega Aerobics Rally 2026" required type="text">
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md font-semibold text-on-surface">Venue Location *</label>
<input class="px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface font-body-md text-body-md outline-none" placeholder="e.g. Levy Mwanawasa Stadium, Ndola" required type="text">
</div>
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md font-semibold text-on-surface">Province / Town *</label>
<select class="px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface font-body-md text-body-md outline-none">
<option>Copperbelt Province</option>
<option>Lusaka Province</option>
<option>Southern Province</option>
<option>Central Province</option>
</select>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md font-semibold text-on-surface">Date *</label>
<input class="px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-body-sm outline-none" required type="date" value="2026-11-28">
</div>
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md font-semibold text-on-surface">Start Time *</label>
<input class="px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-body-sm outline-none" required type="time" value="06:30">
</div>
<div class="flex flex-col gap-1">
<label class="font-label-md text-label-md font-semibold text-on-surface">Capacity Limit *</label>
<input class="px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-body-sm outline-none" required type="number" value="1200">
</div>
</div>
<div class="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container-high/40">
<input checked class="w-4 h-4 accent-primary" id="free-toggle" type="checkbox">
<label class="font-label-md text-label-md text-on-surface cursor-pointer" for="free-toggle">
            100% Free Public Admission (Supported by Defined Style Community Fund)
          </label>
</div>
<div class="pt-space-sm flex items-center justify-end gap-space-sm">
<button class="h-10 px-space-md rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high font-label-lg text-label-lg" type="button">Cancel</button>
<button class="h-10 px-space-lg rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary shadow-sm" type="submit">Publish Session to Portal</button>
</div>
</form>
</div>
</div>
<!-- INTERACTIVE TOAST NOTIFICATION -->
<div class="fixed bottom-6 right-6 z-50 transform translate-y-24 transition-transform duration-300 ease-out flex items-center gap-space-sm px-space-md py-space-sm rounded-xl bg-inverse-surface text-inverse-on-surface shadow-xl" id="admin-toast">
<span class="material-symbols-outlined text-success text-[20px]">check_circle</span>
<span class="font-body-sm text-body-sm font-medium" id="toast-message">Notification triggered</span>
</div>
<!-- SCRIPT FOR CLIENT BEHAVIOR & INTERACTION -->

</div>`

export default function AerobicsManiaPage() {
  return (
    <div
      className="flex flex-col w-full pb-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
