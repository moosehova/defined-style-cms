// @ts-nocheck
export const dynamic = 'force-dynamic'

const html = `<div class="flex flex-col w-full">
<!-- Interactive Script for Filtering & Drawer -->

<!-- Main Canvas Container -->
<div class="px-margin-lg py-space-xl flex flex-col gap-space-lg max-w-[1440px] w-full mx-auto">
<!-- Header Section with Breadcrumbs & Top Utilities -->
<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div class="flex flex-col gap-space-xs max-w-3xl">
<div class="flex items-center gap-space-xs font-label-sm text-label-sm uppercase tracking-wider text-outline mb-1">
<span>CMS Portal</span>
<span class="material-symbols-outlined text-[14px]">chevron_right</span>
<span>Administration</span>
<span class="material-symbols-outlined text-[14px]">chevron_right</span>
<span class="text-primary font-bold">System Activity Log</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Administrative Activity &amp; Audit Log</h1>
<p class="font-body-md text-body-md text-on-surface-variant">
          Comprehensive, immutable record of administrative actions, content updates, publishing workflows, and governance events across the Defined Style CMS platform.
        </p>
</div>
<!-- Quick Action Toolbar -->
<div class="flex items-center gap-space-sm shrink-0">
<button class="h-10 px-space-md rounded-full font-label-lg text-label-lg text-primary hover:bg-surface-container transition-colors flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[18px]">restart_alt</span>
<span>Clear Filters</span>
</button>
<button class="h-10 px-space-lg rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim transition-all shadow-sm font-label-lg text-label-lg flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[18px]">download</span>
<span>Export Audit CSV</span>
</button>
<button class="h-10 w-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors" title="Audit Specifications &amp; Key">
<span class="material-symbols-outlined text-[20px]">info</span>
</button>
</div>
</div>
<!-- Vitality Metrics Bento Summary -->
<div class="grid grid-cols-1 md:grid-cols-4 gap-space-md">
<!-- Card 1: Total Recorded Actions -->
<div class="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-outline uppercase tracking-wider">Indexed Events (30d)</span>
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">history_edu</span>
</div>
</div>
<div class="mt-space-sm flex items-baseline gap-space-xs">
<span class="font-headline-md text-headline-md text-on-surface font-semibold">1,482</span>
<span class="font-label-sm text-label-sm text-success flex items-center font-semibold">
<span class="material-symbols-outlined text-[14px]">north_east</span>+18%
          </span>
</div>
<div class="mt-space-xs font-body-sm text-body-sm text-on-surface-variant">All administrative operations logged</div>
</div>
<!-- Card 2: Security Health Index -->
<div class="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-outline uppercase tracking-wider">Integrity Ledger</span>
<div class="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-fixed">
<span class="material-symbols-outlined text-[20px]">verified_user</span>
</div>
</div>
<div class="mt-space-sm flex items-baseline gap-space-xs">
<span class="font-headline-md text-headline-md text-on-surface font-semibold">100.0%</span>
<span class="font-label-sm text-label-sm text-success font-medium">Valid Hashes</span>
</div>
<div class="mt-space-xs font-body-sm text-body-sm text-on-surface-variant">0 anomalies or untracked changes</div>
</div>
<!-- Card 3: Publishing Velocity -->
<div class="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-outline uppercase tracking-wider">Live Deployments</span>
<div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">publish</span>
</div>
</div>
<div class="mt-space-sm flex items-baseline gap-space-xs">
<span class="font-headline-md text-headline-md text-on-surface font-semibold">42</span>
<span class="font-label-sm text-label-sm text-outline">Across 8 Modules</span>
</div>
<div class="mt-space-xs font-body-sm text-body-sm text-on-surface-variant">Production cache purged automatically</div>
</div>
<!-- Card 4: Current Active Operator -->
<div class="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-outline uppercase tracking-wider">Audited Session</span>
<div class="w-2.5 h-2.5 rounded-full bg-success ring-4 ring-success/20"></div>
</div>
<div class="mt-space-sm flex items-center gap-space-xs">
<span class="font-title-md text-title-md text-on-surface font-semibold truncate">Makungo Muyembe</span>
</div>
<div class="mt-space-xs font-body-sm text-body-sm text-on-surface-variant truncate">Lusaka Gateway • IP: 102.148.16.24</div>
</div>
</div>
<!-- Filter Control Strip -->
<div class="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
<!-- Search Input Field -->
<div class="relative flex-1">
<span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input class="w-full bg-surface-container-low pl-11 pr-space-md py-2.5 rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all" id="search-input" placeholder="Filter activity by administrator, keyword, or affected entity..." type="text">
</div>
<!-- Filter Dropdowns Cluster -->
<div class="flex flex-wrap items-center gap-space-sm">
<!-- Event Type -->
<div class="relative min-w-[180px]">
<select class="w-full appearance-none bg-surface-container-low text-on-surface font-label-md text-label-md px-space-md py-2.5 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" id="action-filter">
<option value>All Action Types</option>
<option value="login">Login Sessions</option>
<option value="created">Content Created</option>
<option value="edited">Content Edited</option>
<option value="published">Content Published</option>
<option value="unpublished">Content Unpublished</option>
<option value="archived">Content Archived</option>
<option value="event">Event Created</option>
<option value="export">Registration Exported</option>
<option value="role">User Role Changed</option>
<option value="schema">Schema Initialized</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">expand_more</span>
</div>
<!-- Date Range Filter -->
<div class="relative min-w-[150px]">
<select class="w-full appearance-none bg-surface-container-low text-on-surface font-label-md text-label-md px-space-md py-2.5 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" id="date-filter">
<option value="7d">Past 7 Days</option>
<option value="30d">Past 30 Days</option>
<option value="today">Today Only</option>
<option value="custom">Custom Range...</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">calendar_today</span>
</div>
<!-- Module Selector -->
<div class="relative min-w-[170px]">
<select class="w-full appearance-none bg-surface-container-low text-on-surface font-label-md text-label-md px-space-md py-2.5 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" id="module-filter">
<option value>All Modules</option>
<option value="website-pages">Website Pages</option>
<option value="homepage">Homepage Manager</option>
<option value="news">News &amp; Media</option>
<option value="aerobics">Aerobics Mania</option>
<option value="events">Events &amp; Marathons</option>
<option value="corporate">Corporate Wellness</option>
<option value="settings">Contact &amp; Settings</option>
<option value="users">Users &amp; Roles</option>
<option value="database">Database Core</option>
</select>
<span class="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">category</span>
</div>
</div>
</div>
<!-- Activity Audit Ledger Table -->
<div class="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
<!-- Table Header & Live Sync Indicator -->
<div class="px-space-md py-space-sm bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span class="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">Realtime Audit Ledger (CAT Timezone UTC+2)</span>
</div>
<div class="font-label-sm text-label-sm text-outline flex items-center gap-space-xs">
<span>Read-only WAL stream</span>
<span class="material-symbols-outlined text-[16px]">lock</span>
</div>
</div>
<!-- Main Responsive Table -->
<!-- Mobile Audit Cards (md:hidden) -->
<div class="md:hidden flex flex-col divide-y divide-surface-container-highest rounded-xl bg-surface-container-lowest overflow-hidden">
<!-- Audit Card 1: Login -->
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Today 10:14 CAT</span><span class="font-label-sm text-label-sm text-outline">18 May 2024 • 08:14 UTC</span></div>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold"><span class="material-symbols-outlined text-[14px]">login</span>Login</span>
</div>
<div class="flex items-center gap-space-sm"><div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">MM</div><div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span><span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span></div></div>
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Admin Workstation</span>
<span class="font-label-sm text-label-sm text-outline">Authenticated session established</span>
<span class="font-label-sm text-label-sm text-outline font-mono">102.148.16.24 (2FA: OK)</span>
</div>
<div class="flex items-center justify-between"><span class="font-label-sm text-label-sm text-outline">Lusaka Secure Node</span><button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary" title="Inspect Hash"><span class="material-symbols-outlined text-[18px]">fingerprint</span></button></div>
</div>
<!-- Audit Card 2: Content Published -->
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Today 10:02 CAT</span><span class="font-label-sm text-label-sm text-outline">18 May 2024 • 08:02 UTC</span></div>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold"><span class="material-symbols-outlined text-[14px]">check_circle</span>Published</span>
</div>
<div class="flex items-center gap-space-sm"><div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">MM</div><div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span><span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span></div></div>
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Website Settings — contact-page-settings</span>
<span class="font-label-sm text-label-sm text-outline">Updated official public helpline and contact dispatch desk</span>
</div>
<div class="flex items-center justify-between"><span class="font-label-sm text-label-sm text-outline">Verified CMS Console</span><button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary" title="Inspect Hash"><span class="material-symbols-outlined text-[18px]">fingerprint</span></button></div>
</div>
<!-- Audit Card 3: Content Edited -->
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Yesterday 16:45 CAT</span><span class="font-label-sm text-label-sm text-outline">17 May 2024 • 14:45 UTC</span></div>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm font-semibold"><span class="material-symbols-outlined text-[14px]">edit_note</span>Content Edited</span>
</div>
<div class="flex items-center gap-space-sm"><div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">MM</div><div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span><span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span></div></div>
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Page Editor: About Us — /about-defined-style</span>
<span class="font-label-sm text-label-sm text-outline">Updated founder ethos narrative block (v1.2) • +124 words / -38 words</span>
</div>
<div class="flex items-center justify-between"><span class="font-label-sm text-label-sm text-outline">Staged to Draft</span><button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary" title="Inspect Hash"><span class="material-symbols-outlined text-[18px]">fingerprint</span></button></div>
</div>
<!-- Audit Card 4: Media Uploaded -->
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Yesterday 14:20 CAT</span><span class="font-label-sm text-label-sm text-outline">17 May 2024 • 12:20 UTC</span></div>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold"><span class="material-symbols-outlined text-[14px]">cloud_upload</span>Media Uploaded</span>
</div>
<div class="flex items-center gap-space-sm"><div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">MM</div><div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span><span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span></div></div>
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Media Library — PNG 1200×480</span>
<span class="font-label-sm text-label-sm text-outline">DSF Logo@4x.png • SHA256: e8b9c4f... (2.4 MB)</span>
</div>
<div class="flex items-center justify-between"><span class="font-label-sm text-label-sm text-outline">Storage: brand-assets</span><button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary" title="Inspect Hash"><span class="material-symbols-outlined text-[18px]">fingerprint</span></button></div>
</div>
<!-- Audit Card 5: Schema Initialized -->
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">3 days ago</span><span class="font-label-sm text-label-sm text-outline">15 May 2024 • 06:00 UTC</span></div>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-semibold"><span class="material-symbols-outlined text-[14px]">database</span>Schema Init</span>
</div>
<div class="flex items-center gap-space-sm"><div class="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center"><span class="material-symbols-outlined text-[16px]">dns</span></div><div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold">System Architecture</span><span class="font-label-sm text-label-sm text-outline font-medium">Genesis Daemon</span></div></div>
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-body-sm text-body-sm text-on-surface font-medium">PostgreSQL — prod-db-zambia-01</span>
<span class="font-label-sm text-label-sm text-outline">Core tables + RLS policies active • Migration: 20240515_001_init</span>
</div>
<div class="flex items-center justify-between"><span class="font-label-sm text-label-sm text-outline">Supabase Primary Node</span><button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary" title="Inspect Hash"><span class="material-symbols-outlined text-[18px]">fingerprint</span></button></div>
</div>
</div>
<div class="hidden md:block overflow-x-auto">
<table class="w-full text-left font-body-sm text-body-sm text-on-surface border-collapse">
<thead>
<tr class="bg-surface-container-high/40 text-outline font-label-sm text-label-sm uppercase tracking-wider select-none">
<th class="py-3.5 px-space-md font-semibold">Timestamp</th>
<th class="py-3.5 px-space-md font-semibold">Administrator</th>
<th class="py-3.5 px-space-md font-semibold">Action Type</th>
<th class="py-3.5 px-space-md font-semibold">Target Entity</th>
<th class="py-3.5 px-space-md font-semibold">Changes &amp; Operation Scope</th>
<th class="py-3.5 px-space-md font-semibold">Security Context</th>
<th class="py-3.5 px-space-md font-semibold text-right">Receipt</th>
</tr>
</thead>
<tbody class="divide-y-0" id="audit-table-body">
<!-- Row 1: Login -->
<tr class="audit-row hover:bg-surface-container-low/60 transition-colors group">
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Today 10:14 CAT</span>
<span class="font-label-sm text-label-sm text-outline">18 May 2024 • 08:14 UTC</span>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">
                    MM
                  </div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span>
<span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span>
</div>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-[14px]">login</span>
                  Login
                </span>
</td>
<td class="py-space-md px-space-md align-top">
<div class="flex flex-col">
<span class="font-body-md text-body-md text-on-surface font-medium">Admin Workstation</span>
<span class="font-label-sm text-label-sm text-outline">Auth Provider: Supabase Core</span>
</div>
</td>
<td class="py-space-md px-space-md align-top max-w-xs">
<div class="flex flex-col gap-1">
<span class="text-on-surface font-medium">Authenticated session established</span>
<span class="text-outline text-label-sm font-mono truncate">Token: jwt_sec_99182a4c... (TTL: 8 hrs)</span>
</div>
</td>
<td class="py-space-md px-space-md align-top whitespace-nowrap">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-success">shield</span> Lusaka Secure Node
                  </span>
<span class="font-label-sm text-label-sm text-outline font-mono">102.148.16.24 (2FA: OK)</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right whitespace-nowrap">
<button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary transition-colors" title="Inspect Hash">
<span class="material-symbols-outlined text-[18px]">fingerprint</span>
</button>
</td>
</tr>
<!-- Row 2: Content Published -->
<tr class="audit-row hover:bg-surface-container-low/60 transition-colors group">
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Today 10:02 CAT</span>
<span class="font-label-sm text-label-sm text-outline">18 May 2024 • 08:02 UTC</span>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">
                    MM
                  </div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span>
<span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span>
</div>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-[14px]">check_circle</span>
                  Content Published
                </span>
</td>
<td class="py-space-md px-space-md align-top">
<div class="flex flex-col">
<span class="font-body-md text-body-md text-on-surface font-medium">Website Settings</span>
<span class="font-label-sm text-label-sm text-outline">Module: contact-page-settings</span>
</div>
</td>
<td class="py-space-md px-space-md align-top max-w-xs">
<div class="flex flex-col gap-1">
<span class="text-on-surface font-medium">Updated official public helpline and contact dispatch desk</span>
<span class="text-outline text-label-sm">Fields: +260 97 1234567, contact@definedstyle.zm</span>
</div>
</td>
<td class="py-space-md px-space-md align-top whitespace-nowrap">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-primary">terminal</span> Verified CMS Console
                  </span>
<span class="font-label-sm text-label-sm text-outline">Edge CDN invalidated</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right whitespace-nowrap">
<button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary transition-colors" title="Inspect Hash">
<span class="material-symbols-outlined text-[18px]">fingerprint</span>
</button>
</td>
</tr>
<!-- Row 3: Content Edited -->
<tr class="audit-row hover:bg-surface-container-low/60 transition-colors group">
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Yesterday 16:45 CAT</span>
<span class="font-label-sm text-label-sm text-outline">17 May 2024 • 14:45 UTC</span>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">
                    MM
                  </div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span>
<span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span>
</div>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-[14px]">edit_note</span>
                  Content Edited
                </span>
</td>
<td class="py-space-md px-space-md align-top">
<div class="flex flex-col">
<span class="font-body-md text-body-md text-on-surface font-medium">Page Editor: About Us</span>
<span class="font-label-sm text-label-sm text-outline">Slug: /about-defined-style</span>
</div>
</td>
<td class="py-space-md px-space-md align-top max-w-xs">
<div class="flex flex-col gap-1">
<span class="text-on-surface font-medium">Updated founder ethos narrative block (v1.2)</span>
<span class="text-outline text-label-sm font-mono">+124 words / -38 words revision</span>
</div>
</td>
<td class="py-space-md px-space-md align-top whitespace-nowrap">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-warning">draft</span> Staged to Draft
                  </span>
<span class="font-label-sm text-label-sm text-outline">Unpublished workspace</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right whitespace-nowrap">
<button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary transition-colors" title="Inspect Hash">
<span class="material-symbols-outlined text-[18px]">fingerprint</span>
</button>
</td>
</tr>
<!-- Row 4: Media Uploaded -->
<tr class="audit-row hover:bg-surface-container-low/60 transition-colors group">
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Yesterday 14:20 CAT</span>
<span class="font-label-sm text-label-sm text-outline">17 May 2024 • 12:20 UTC</span>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-sm text-label-sm">
                    MM
                  </div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Makungo Muyembe</span>
<span class="font-label-sm text-label-sm text-primary font-medium">Super Admin</span>
</div>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-[14px]">cloud_upload</span>
                  Media Uploaded
                </span>
</td>
<td class="py-space-md px-space-md align-top">
<div class="flex flex-col">
<span class="font-body-md text-body-md text-on-surface font-medium">Media Library</span>
<span class="font-label-sm text-label-sm text-outline">Format: PNG • Dimensions: 1200x480</span>
</div>
</td>
<td class="py-space-md px-space-md align-top max-w-xs">
<div class="flex flex-col gap-1">
<span class="text-on-surface font-medium">Uploaded high-resolution brandmark DSF Logo@4x.png</span>
<span class="text-outline text-label-sm font-mono">SHA256: e8b9c4f... (2.4 MB)</span>
</div>
</td>
<td class="py-space-md px-space-md align-top whitespace-nowrap">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-primary">folder_shared</span> Storage: brand-assets
                  </span>
<span class="font-label-sm text-label-sm text-outline">S3 Bucket ACL: Public Read</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right whitespace-nowrap">
<button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary transition-colors" title="Inspect Hash">
<span class="material-symbols-outlined text-[18px]">fingerprint</span>
</button>
</td>
</tr>
<!-- Row 5: Schema Initialized -->
<tr class="audit-row hover:bg-surface-container-low/60 transition-colors group">
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">3 days ago</span>
<span class="font-label-sm text-label-sm text-outline">15 May 2024 • 06:00 UTC</span>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-bold font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px]">dns</span>
</div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">System Architecture</span>
<span class="font-label-sm text-label-sm text-outline font-medium">Genesis Daemon</span>
</div>
</div>
</td>
<td class="py-space-md px-space-md whitespace-nowrap align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-[14px]">database</span>
                  Schema Initialized
                </span>
</td>
<td class="py-space-md px-space-md align-top">
<div class="flex flex-col">
<span class="font-body-md text-body-md text-on-surface font-medium">PostgreSQL Database</span>
<span class="font-label-sm text-label-sm text-outline">Cluster: prod-db-zambia-01</span>
</div>
</td>
<td class="py-space-md px-space-md align-top max-w-xs">
<div class="flex flex-col gap-1">
<span class="text-on-surface font-medium">Core tables and Row Level Security policies active</span>
<span class="text-outline text-label-sm">Tables: users, events, aerobics, media, audit_log</span>
</div>
</td>
<td class="py-space-md px-space-md align-top whitespace-nowrap">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-success">memory</span> Supabase Primary Node
                  </span>
<span class="font-label-sm text-label-sm text-outline">Migration ID: 20240515_001_init</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right whitespace-nowrap">
<button class="p-1 rounded hover:bg-surface-container text-outline hover:text-primary transition-colors" title="Inspect Hash">
<span class="material-symbols-outlined text-[18px]">fingerprint</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Search Empty State Feedback (Hidden by Default) -->
<div class="hidden py-space-xl px-space-md flex flex-col items-center justify-center text-center" id="filter-empty-state">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-outline mb-space-sm">
<span class="material-symbols-outlined text-[32px]">manage_search</span>
</div>
<h3 class="font-title-md text-title-md text-on-surface font-semibold">No activity matching filter parameters</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant max-w-md mt-1">
          Audit logs are permanently retained and cannot be manually modified or truncated. Try adjusting your search query, selecting &#34;All Modules&#34;, or resetting filters.
        </p>
<button class="mt-space-md px-space-lg py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary/90 transition-all shadow-sm">
          Reset Filter Settings
        </button>
</div>
<!-- Pagination & Status Subfooter -->
<div class="px-space-md py-3.5 bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-sm font-label-md text-label-md text-outline">
<div class="flex items-center gap-space-xs">
<span>Showing <strong>5</strong> of <strong>1,482</strong> entries</span>
<span>•</span>
<span class="text-on-surface">Page 1 of 297</span>
</div>
<div class="flex items-center gap-space-xs">
<button class="h-8 px-space-md rounded-lg bg-surface-container text-outline/50 font-label-sm text-label-sm cursor-not-allowed" disabled>Previous</button>
<button class="h-8 w-8 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm font-semibold">1</button>
<button class="h-8 w-8 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors">2</button>
<button class="h-8 w-8 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors">3</button>
<span class="px-1 text-outline">...</span>
<button class="h-8 w-8 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors">297</button>
<button class="h-8 px-space-md rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors">Next</button>
</div>
</div>
</div>
<!-- Cryptographic Telemetry & Integrity Notice Card -->
<div class="bg-surface-container-low p-space-md rounded-xl flex flex-col md:flex-row items-center justify-between gap-space-md">
<div class="flex items-center gap-space-md">
<div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined text-[26px]">gavel</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-2">
<span class="font-title-sm text-title-sm text-on-surface font-semibold">Zambian Corporate Governance &amp; Data Protection Compliance</span>
<span class="px-2 py-0.5 rounded text-[10px] bg-success/15 text-success font-bold uppercase tracking-wider">Compliant (ZDPA)</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Audit Integrity: Every record is cryptographically indexed and synchronized with database trigger events. Log entries represent actual recorded operations and cannot be modified by any portal role.
          </p>
</div>
</div>
<div class="flex items-center gap-space-sm shrink-0">
<div class="flex flex-col items-end text-right font-label-sm text-label-sm text-outline">
<span>Ledger Hash: <strong class="font-mono text-on-surface">sha256:7f08...bd8a</strong></span>
<span>Verified against Supabase RLS</span>
</div>
<div class="w-8 h-8 rounded-full bg-success/10 text-success flex items-center justify-center">
<span class="material-symbols-outlined text-[18px]">verified</span>
</div>
</div>
</div>
</div>
<!-- Detail / Cryptographic Telemetry Drawer (Slide-over) -->
<div class="fixed inset-y-0 right-0 w-96 max-w-full bg-surface-container-lowest shadow-2xl z-50 transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col" id="telemetry-drawer">
<!-- Drawer Header -->
<div class="p-space-lg bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<span class="material-symbols-outlined text-primary text-[22px]">verified</span>
<div class="flex flex-col">
<h2 class="font-title-md text-title-md text-on-surface font-semibold">Cryptographic Receipt</h2>
<span class="font-label-sm text-label-sm text-outline">Record Proof &amp; Raw Payload</span>
</div>
</div>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<!-- Drawer Body -->
<div class="p-space-lg flex-1 overflow-y-auto flex flex-col gap-space-lg">
<div class="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-xs">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Verification Status</span>
<div class="flex items-center gap-space-sm text-success font-title-sm text-title-sm font-semibold">
<span class="material-symbols-outlined text-[20px]">task_alt</span>
<span>Signature Valid &amp; Immutable</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-1">
          Captured via PostgreSQL pg_audit trigger. Timestamp validated by Lusaka Network Time Protocol (NTP) synchronized stratum.
        </p>
</div>
<div class="flex flex-col gap-space-xs">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Payload Summary</span>
<div class="bg-surface-container p-space-md rounded-xl font-mono text-xs text-on-surface flex flex-col gap-2 overflow-x-auto">
<div><span class="text-primary font-bold">event_uuid:</span> &#34;9e48a120-192a-4f51-b012-e8913bfa7041&#34;</div>
<div><span class="text-primary font-bold">operator:</span> &#34;admin@definedstyle.zm&#34;</div>
<div><span class="text-primary font-bold">role:</span> &#34;SUPER_ADMIN&#34;</div>
<div><span class="text-primary font-bold">target_schema:</span> &#34;public.site_settings&#34;</div>
<div><span class="text-primary font-bold">operation:</span> &#34;UPDATE&#34;</div>
<div><span class="text-primary font-bold">ip_address:</span> &#34;102.148.16.24&#34;</div>
<div><span class="text-primary font-bold">user_agent:</span> &#34;Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)&#34;</div>
</div>
</div>
<div class="flex flex-col gap-space-xs">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Platform Architecture Integrity</span>
<div class="flex items-center gap-space-sm p-space-md rounded-xl bg-surface-container-low">
<span class="material-symbols-outlined text-outline">storage</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md font-semibold text-on-surface">Defined Style Cloud Node 01</span>
<span class="font-label-sm text-label-sm text-outline">Zambia Enterprise Cluster</span>
</div>
</div>
</div>
</div>
<!-- Drawer Footer -->
<div class="p-space-md bg-surface-container-low flex justify-end">
<button class="px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary/90 transition-all">
        Close Inspector
      </button>
</div>
</div>
</div>`

export default function ActivityLogPage() {
  return (
    <div
      className="flex flex-col w-full pb-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
