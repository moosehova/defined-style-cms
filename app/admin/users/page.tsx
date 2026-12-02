// @ts-nocheck
export const dynamic = 'force-dynamic'

const html = `<div class="flex flex-col w-full">
<!-- Subtle Ambient Glow -->
<div class="relative w-full px-margin-lg py-space-lg flex flex-col gap-space-lg">
<div class="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
<!-- Header & Action Section -->
<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div class="flex flex-col max-w-2xl">
<div class="flex items-center gap-space-xs font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
<span class="material-symbols-outlined text-[16px]">admin_panel_settings</span>
<span>Access Governance &amp; Security</span>
</div>
<h1 class="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight mt-1">Users &amp; Role-Based Permissions</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
          Manage administrator accounts, assign access tiers, and control platform governance. Roles are strictly designated and audited by authorized super administrators.
        </p>
</div>
<div class="flex items-center gap-space-sm flex-wrap self-start lg:self-center">
<button class="flex items-center gap-space-xs px-5 h-10 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-all font-label-lg text-label-lg shadow-sm" id="openAuditModalBtn" type="button">
<span class="material-symbols-outlined text-[18px] text-outline">policy</span>
<span>Audit Access Policy</span>
</button>
<button class="flex items-center gap-space-xs px-6 h-10 rounded-full bg-primary-container text-on-primary hover:bg-primary transition-all font-label-lg text-label-lg shadow-md hover:shadow-lg active:scale-95" id="openInviteModalBtn" type="button">
<span class="material-symbols-outlined text-[18px]">person_add</span>
<span>+ Invite New Administrator</span>
</button>
</div>
</div>
<!-- Overview KPI Metrics (4 Tonal Surface Cards) -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
<!-- Card 1 -->
<div class="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Total Administrators</span>
<div class="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">manage_accounts</span>
</div>
</div>
<div class="mt-4 flex items-baseline justify-between">
<span class="font-headline-md text-headline-md font-bold text-on-surface">1</span>
<span class="font-label-sm text-label-sm text-success bg-surface-container px-2 py-0.5 rounded-full font-medium">Super Admin Baseline</span>
</div>
<div class="mt-2 w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
<div class="bg-primary h-full rounded-full" style="width: 100%;"></div>
</div>
</div>
<!-- Card 2 -->
<div class="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Active Accounts</span>
<div class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-success">
<span class="material-symbols-outlined text-[20px]">how_to_reg</span>
</div>
</div>
<div class="mt-4 flex items-baseline justify-between">
<span class="font-headline-md text-headline-md font-bold text-on-surface">1</span>
<span class="font-label-sm text-label-sm text-success flex items-center gap-0.5 font-medium">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span> 100% Operational
          </span>
</div>
<div class="mt-2 w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
<div class="bg-success h-full rounded-full" style="width: 100%;"></div>
</div>
</div>
<!-- Card 3 -->
<div class="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Pending Invitations</span>
<div class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-outline">
<span class="material-symbols-outlined text-[20px]">mark_email_unread</span>
</div>
</div>
<div class="mt-4 flex items-baseline justify-between">
<span class="font-headline-md text-headline-md font-bold text-on-surface">0</span>
<span class="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-full">No Open Invites</span>
</div>
<div class="mt-2 w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
<div class="bg-outline h-full rounded-full" style="width: 0%;"></div>
</div>
</div>
<!-- Card 4 -->
<div class="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant font-medium">Access Governance</span>
<div class="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">security</span>
</div>
</div>
<div class="mt-4 flex flex-col">
<span class="font-title-md text-title-md font-semibold text-primary">Strict RBAC &amp; RLS</span>
<span class="font-label-sm text-label-sm text-outline mt-0.5">Row-Level Security Active</span>
</div>
<div class="mt-2 flex items-center gap-1 font-label-sm text-label-sm text-success">
<span class="material-symbols-outlined text-[14px]">verified_user</span>
<span>Policy enforcement nominal</span>
</div>
</div>
</div>
<!-- Main Content Area: Directory & Permissions -->
<div class="bg-surface-container-lowest rounded-xl shadow-sm p-space-md flex flex-col gap-space-md">
<!-- Section Top Filters & Tabs -->
<div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-sm border-b-0">
<!-- Interactive Pill Tabs -->
<div class="flex items-center gap-space-xs overflow-x-auto pb-1" id="tabContainer">
<button class="px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm transition-colors flex items-center gap-1.5" data-filter="all">
<span>All Users</span>
<span class="px-1.5 py-0.2 bg-on-primary/20 rounded-full text-label-sm font-semibold">1</span>
</button>
<button class="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors flex items-center gap-1.5" data-filter="super_admin">
<span>Super Admin</span>
<span class="px-1.5 py-0.2 bg-outline-variant/40 rounded-full text-label-sm">1</span>
</button>
<button class="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors flex items-center gap-1.5" data-filter="editor">
<span>Content Editors</span>
<span class="px-1.5 py-0.2 bg-outline-variant/40 rounded-full text-label-sm">0</span>
</button>
<button class="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors flex items-center gap-1.5" data-filter="enquiries">
<span>Enquiries Managers</span>
<span class="px-1.5 py-0.2 bg-outline-variant/40 rounded-full text-label-sm">0</span>
</button>
<button class="px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors flex items-center gap-1.5" data-filter="deactivated">
<span>Deactivated</span>
<span class="px-1.5 py-0.2 bg-outline-variant/40 rounded-full text-label-sm">0</span>
</button>
</div>
<!-- Global Directory Count Indicator -->
<div class="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm whitespace-nowrap self-end md:self-center">
<span class="inline-block w-2 h-2 rounded-full bg-success"></span>
<span>Lusaka Node Synchronized</span>
</div>
</div>
<!-- Action & Search Toolbar -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-space-sm items-center">
<!-- Search Input -->
<div class="md:col-span-6 relative flex items-center">
<span class="material-symbols-outlined absolute left-3.5 text-outline text-[20px]">search</span>
<input class="w-full bg-surface-container-low pl-10 pr-space-md py-2.5 rounded-xl font-body-md text-body-md text-on-surface placeholder-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary shadow-inner" id="userSearchInput" placeholder="Search administrators by name or email..." type="text">
</div>
<!-- Role Filter Dropdown -->
<div class="md:col-span-3 relative">
<select class="w-full appearance-none bg-surface-container-low px-space-md py-2.5 rounded-xl font-label-md text-label-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary cursor-pointer pr-9" id="roleFilterSelect">
<option value="all">Role: All Roles</option>
<option value="Super Administrator">Super Administrator</option>
<option value="Content Editor">Content Editor</option>
<option value="Enquiries Manager">Enquiries Manager</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">expand_more</span>
</div>
<!-- Status Filter Dropdown -->
<div class="md:col-span-3 relative">
<select class="w-full appearance-none bg-surface-container-low px-space-md py-2.5 rounded-xl font-label-md text-label-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary cursor-pointer pr-9" id="statusFilterSelect">
<option value="all">Status: All Statuses</option>
<option value="Active">Active Operational</option>
<option value="Invited">Invitation Pending</option>
<option value="Suspended">Suspended / Inactive</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-3 text-outline text-[18px] pointer-events-none">tune</span>
</div>
</div>
<!-- Users Table -->
<!-- Mobile User Cards (md:hidden) -->
<div class="md:hidden flex flex-col divide-y divide-surface-container-highest rounded-xl bg-surface-container-low/50 overflow-hidden">
<div class="p-space-md flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-title-sm text-title-sm font-bold shadow-sm">MM</div>
<div class="flex flex-col"><span class="font-title-sm text-title-sm text-on-surface font-semibold flex items-center gap-1.5">Makungo Muyembe <span class="material-symbols-outlined text-[16px] text-primary" style="font-variation-settings: 'FILL' 1;">verified</span></span><span class="font-body-sm text-body-sm text-outline">Executive Director &amp; Lead</span></div>
</div>
<button class="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant"><span class="material-symbols-outlined text-[20px]">more_vert</span></button>
</div>
<div class="grid grid-cols-2 gap-space-sm">
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Role</span>
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold w-fit"><span class="w-1.5 h-1.5 rounded-full bg-primary"></span>Super Administrator</span>
</div>
<div class="flex flex-col gap-0.5 bg-surface-container rounded-lg p-space-sm">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Status</span>
<span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface-container text-success font-label-sm text-label-sm font-semibold w-fit"><span class="w-2 h-2 rounded-full bg-success"></span>Active</span>
</div>
</div>
<div class="flex flex-col gap-0.5">
<div class="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface"><span class="material-symbols-outlined text-[16px] text-outline">mail</span><span>makungo@definedstyle.co.zm</span></div>
<div class="flex items-center gap-1.5 font-body-sm text-body-sm text-outline"><span class="material-symbols-outlined text-[16px] text-outline">schedule</span><span>Last login: Today, 10:14 AM — Lusaka Central (102.148.x)</span></div>
</div>
</div>
</div>
<div class="hidden md:block overflow-x-auto rounded-xl bg-surface-container-low/50">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-high text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
<th class="py-3 px-space-md rounded-l-lg font-semibold">Administrator</th>
<th class="py-3 px-space-md font-semibold">Official Email</th>
<th class="py-3 px-space-md font-semibold">Assigned Role</th>
<th class="py-3 px-space-md font-semibold">Status</th>
<th class="py-3 px-space-md font-semibold">Last Login</th>
<th class="py-3 px-space-md text-right rounded-r-lg font-semibold">Actions</th>
</tr>
</thead>
<tbody id="userTableBody">
<!-- Row 1: Primary Super Administrator -->
<tr class="bg-surface-container-lowest hover:bg-surface-container transition-colors" data-role="Super Administrator" data-status="Active">
<td class="py-4 px-space-md">
<div class="flex items-center gap-space-sm">
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-title-sm text-title-sm font-bold shadow-sm">
                    MM
                  </div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm text-on-surface font-semibold flex items-center gap-1.5">
                      Makungo Muyembe
                      <span class="material-symbols-outlined text-[16px] text-primary" style="font-variation-settings: &#39;FILL&#39; 1;" title="Root Administrator">verified</span>
</span>
<span class="font-body-sm text-body-sm text-outline">Executive Director &amp; Lead</span>
</div>
</div>
</td>
<td class="py-4 px-space-md">
<div class="flex items-center gap-1.5 font-body-md text-body-md text-on-surface">
<span class="material-symbols-outlined text-[16px] text-outline">mail</span>
<a class="hover:text-primary transition-colors hover:underline" href="mailto:makungo@definedstyle.co.zm">makungo@definedstyle.co.zm</a>
</div>
</td>
<td class="py-4 px-space-md">
<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Super Administrator
                </span>
</td>
<td class="py-4 px-space-md">
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-success font-label-sm text-label-sm font-semibold">
<span class="w-2 h-2 rounded-full bg-success"></span>
                  Active
                </span>
</td>
<td class="py-4 px-space-md">
<div class="flex flex-col">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Today, 10:14 AM</span>
<span class="font-label-sm text-label-sm text-outline">IP: Lusaka Central (102.148.x)</span>
</div>
</td>
<td class="py-4 px-space-md text-right relative">
<div class="inline-flex items-center gap-1">
<button aria-label="Action options" class="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors focus:bg-surface-container-high">
<span class="material-symbols-outlined text-[20px]">more_vert</span>
</button>
<!-- Dropdown Menu -->
<div class="hidden absolute right-4 top-12 z-30 w-48 bg-surface-container-lowest rounded-xl shadow-xl py-1.5 flex flex-col text-left" id="menu-1">
<button class="px-space-md py-2 font-body-sm text-body-sm text-on-surface hover:bg-surface-container-high flex items-center gap-2 transition-colors">
<span class="material-symbols-outlined text-[18px] text-outline">badge</span>
<span>Edit Role</span>
</button>
<button class="px-space-md py-2 font-body-sm text-body-sm text-on-surface hover:bg-surface-container-high flex items-center gap-2 transition-colors">
<span class="material-symbols-outlined text-[18px] text-outline">receipt_long</span>
<span>Audit Activity</span>
</button>
<div class="h-px bg-surface-container-highest my-1"></div>
<button class="px-space-md py-2 font-body-sm text-body-sm text-outline cursor-not-allowed flex items-center gap-2 opacity-50" disabled title="Primary owner cannot be deactivated">
<span class="material-symbols-outlined text-[18px]">person_off</span>
<span>Deactivate Account</span>
</button>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Empty State Indicator (Hidden by default, used when filtering returns 0) -->
<div class="hidden py-space-xl flex flex-col items-center justify-center text-center" id="emptySearchNotice">
<div class="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-outline mb-space-sm">
<span class="material-symbols-outlined text-[28px]">search_off</span>
</div>
<h2 class="font-title-md text-title-md font-semibold text-on-surface">No administrators found</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant max-w-sm mt-1">There are currently no staff members matching the selected role or filter criteria.</p>
<button class="mt-space-md px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim font-label-md text-label-md transition-colors">
          Reset Filter Selections
        </button>
</div>
<!-- Security Callout Note Banner -->
<div class="p-space-md rounded-xl bg-surface-container flex items-start gap-space-md mt-space-xs">
<div class="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[24px]">lock</span>
</div>
<div class="flex flex-col">
<span class="font-title-sm text-title-sm font-semibold text-on-surface">Cryptographic &amp; Credential Security Standards</span>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5 leading-relaxed">
            Defined Style Health &amp; Fitness employs end-to-end identity federation. Password policies, multi-factor authentication (MFA/2FA), and session revoking are strictly enforced at the authentication provider level. Staff passwords are never displayed, exposed to administrators, or stored in frontend state.
          </p>
</div>
</div>
</div>
<!-- Role Definitions Reference Panel (Beside/Grid breakdown) -->
<div class="flex flex-col gap-space-md mt-space-xs">
<div class="flex items-center justify-between">
<div>
<h2 class="font-title-lg text-title-lg font-semibold text-on-surface">Role Definitions &amp; Access Matrix</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">Standardized privilege scope configured under the Lusaka operations governance mandate.</p>
</div>
<span class="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full font-medium">3 Tiers Active</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<!-- Role 1: Super Administrator -->
<div class="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div class="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold">
                Tier 1 • Root
              </span>
<span class="material-symbols-outlined text-primary text-[22px]">shield_person</span>
</div>
<h3 class="font-title-md text-title-md font-bold text-on-surface">Super Administrator</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
              Full access to all system modules, SEO meta, user role delegation, content publishing, and database policy parameters.
            </p>
<div class="mt-space-md flex flex-col gap-2">
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>User role allocation &amp; revoking</span>
</div>
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Website settings &amp; DNS/SEO controls</span>
</div>
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Audit log clearing &amp; export</span>
</div>
</div>
</div>
<div class="mt-space-lg pt-space-sm border-t-0 flex items-center justify-between font-label-sm text-label-sm text-outline">
<span>Members Assigned</span>
<span class="font-semibold text-on-surface">1 Account</span>
</div>
</div>
<!-- Role 2: Content Editor -->
<div class="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div class="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                Tier 2 • Publishing
              </span>
<span class="material-symbols-outlined text-secondary text-[22px]">edit_note</span>
</div>
<h3 class="font-title-md text-title-md font-bold text-on-surface">Content Editor</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
              Manage website pages, news articles, multimedia assets, Aerobics Mania schedules, and marathon descriptions.
            </p>
<div class="mt-space-md flex flex-col gap-2">
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Create &amp; publish articles, pages</span>
</div>
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Media library uploads &amp; tagging</span>
</div>
<div class="flex items-center gap-2 font-label-sm text-label-sm text-outline">
<span class="material-symbols-outlined text-[16px] text-error">cancel</span>
<span>Cannot modify system security/users</span>
</div>
</div>
</div>
<div class="mt-space-lg pt-space-sm border-t-0 flex items-center justify-between font-label-sm text-label-sm text-outline">
<span>Members Assigned</span>
<span class="font-semibold text-on-surface">0 Accounts</span>
</div>
</div>
<!-- Role 3: Enquiries Manager -->
<div class="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div class="absolute top-0 left-0 right-0 h-1 bg-warning"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-warning font-label-sm text-label-sm font-semibold">
                Tier 3 • Operations
              </span>
<span class="material-symbols-outlined text-warning text-[22px]">inbox</span>
</div>
<h3 class="font-title-md text-title-md font-bold text-on-surface">Enquiries Manager</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
              Review and triage public inquiries, event registration submissions, and corporate fitness wellness proposals.
            </p>
<div class="mt-space-md flex flex-col gap-2">
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Access contact enquiry pipelines</span>
</div>
<div class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
<span class="material-symbols-outlined text-[16px] text-success">check_circle</span>
<span>Export event registration lists</span>
</div>
<div class="flex items-center gap-2 font-label-sm text-label-sm text-outline">
<span class="material-symbols-outlined text-[16px] text-outline">visibility</span>
<span>Read-only on website layouts</span>
</div>
</div>
</div>
<div class="mt-space-lg pt-space-sm border-t-0 flex items-center justify-between font-label-sm text-label-sm text-outline">
<span>Members Assigned</span>
<span class="font-semibold text-on-surface">0 Accounts</span>
</div>
</div>
</div>
</div>
</div>
<!-- Modal: Invite New Administrator (Embedded Micro-component) -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm" id="inviteModal">
<div class="bg-surface-container-lowest rounded-2xl shadow-xl max-w-lg w-full p-space-lg flex flex-col gap-space-md transform transition-all">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-xs">
<div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">person_add</span>
</div>
<h3 class="font-title-md text-title-md font-bold text-on-surface">Invite Administrator</h3>
</div>
<button class="p-1 rounded-full hover:bg-surface-container text-outline hover:text-on-surface transition-colors" id="closeInviteModalBtn" type="button">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant">
        Send an official onboarding invitation to join the Defined Style Zambia management portal. Credentials require two-factor activation.
      </p>
<form class="flex flex-col gap-space-sm" id="inviteAdminForm">
<div class="flex flex-col gap-1">
<label class="font-label-sm text-label-sm text-on-surface font-semibold" for="inviteName">Full Official Name</label>
<input class="w-full bg-surface-container-low px-space-md py-2.5 rounded-xl font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest" id="inviteName" placeholder="e.g. Chileshe Mwape" required type="text">
</div>
<div class="flex flex-col gap-1">
<label class="font-label-sm text-label-sm text-on-surface font-semibold" for="inviteEmail">Official Defined Style Email Address</label>
<input class="w-full bg-surface-container-low px-space-md py-2.5 rounded-xl font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest" id="inviteEmail" placeholder="name@definedstyle.co.zm" required type="email">
</div>
<div class="flex flex-col gap-1">
<label class="font-label-sm text-label-sm text-on-surface font-semibold" for="inviteRoleSelect">Assigned Security Tier</label>
<select class="w-full bg-surface-container-low px-space-md py-2.5 rounded-xl font-label-md text-label-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" id="inviteRoleSelect" required>
<option value="Content Editor">Content Editor (Website publishing &amp; media)</option>
<option value="Enquiries Manager">Enquiries Manager (Registrations &amp; communication)</option>
<option value="Super Administrator">Super Administrator (Complete governance control)</option>
</select>
</div>
<div class="p-space-sm bg-surface-container rounded-lg flex items-center gap-space-xs text-outline font-label-sm text-label-sm mt-1">
<span class="material-symbols-outlined text-[16px] text-primary">info</span>
<span>An activation link valid for 48 hours will be dispatched via email.</span>
</div>
<div class="flex items-center justify-end gap-space-sm mt-space-md">
<button class="px-5 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors" id="cancelInviteBtn" type="button">
            Cancel
          </button>
<button class="px-6 h-10 rounded-full bg-primary-container text-on-primary hover:bg-primary font-label-lg text-label-lg shadow-md transition-all" type="submit">
            Send Invitation
          </button>
</div>
</form>
</div>
</div>
<!-- Modal: Access Policy Audit Details -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm" id="auditModal">
<div class="bg-surface-container-lowest rounded-2xl shadow-xl max-w-xl w-full p-space-lg flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-xs">
<div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">policy</span>
</div>
<h3 class="font-title-md text-title-md font-bold text-on-surface">Platform Security &amp; Access Policy</h3>
</div>
<button class="p-1 rounded-full hover:bg-surface-container text-outline hover:text-on-surface transition-colors" id="closeAuditModalBtn" type="button">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div class="flex flex-col gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
<p>This Defined Style Zambia administration deployment implements the following zero-trust operational protocols:</p>
<div class="space-y-2 mt-1">
<div class="p-3 bg-surface-container-low rounded-lg flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-[18px]">verified</span>
<div>
<strong class="text-on-surface">Row Level Security (RLS):</strong>
              Direct database reads require cryptographically signed JWT tokens issued by the auth provider.
            </div>
</div>
<div class="p-3 bg-surface-container-low rounded-lg flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-[18px]">verified</span>
<div>
<strong class="text-on-surface">Session Inactivity Timeout:</strong>
              Admin sessions automatically expire after 15 minutes of inactivity in the Lusaka portal.
            </div>
</div>
<div class="p-3 bg-surface-container-low rounded-lg flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-[18px]">verified</span>
<div>
<strong class="text-on-surface">Privilege Separation:</strong>
              Financial sponsorships and database backup controls are isolated from general content management.
            </div>
</div>
</div>
</div>
<div class="flex justify-end mt-2">
<button class="px-5 h-10 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-sm" id="confirmAuditModalBtn" type="button">
          Acknowledge &amp; Close
        </button>
</div>
</div>
</div>
</div>
`

export default function UsersPermissionsPage() {
  return (
    <div
      className="flex flex-col w-full pb-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
