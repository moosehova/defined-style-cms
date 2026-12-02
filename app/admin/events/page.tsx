export const dynamic = 'force-dynamic'

export default function EventsMarathonsPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Interactive Script to Ensure Sidebar 'Events & Marathons' is marked Active */}
<script>
    (function syncSidebar() {
      const activeLink = document.querySelector('aside nav a[data-path="events-and-marathons"]');
      if (activeLink) {
        document.querySelectorAll('aside nav a').forEach(el => {
          el.classList.remove('bg-primary-container', 'text-on-primary', 'font-bold');
          el.classList.add('text-on-surface-variant');
        });
        activeLink.classList.remove('text-on-surface-variant');
        activeLink.classList.add('bg-primary-container', 'text-on-primary', 'font-bold');
      }
    })();
  </script>
{/* Top Context Navigation & Header Bar */}
<div className="flex flex-col gap-space-sm mb-space-lg">
{/* Breadcrumb */}
<nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
<span className="hover:text-primary transition-colors cursor-pointer">CMS Portal</span>
<span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
<span className="text-on-surface font-semibold">Events &amp; Marathons</span>
</nav>
{/* Page Title & Header Actions */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex flex-col">
<h1 className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">
          Events &amp; Supported Road Races Manager
        </h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
          Curate, track, and delineate Defined Style&#39;s operational role across Zambian athletic runs, community fitness walks, and marathons.
        </p>
</div>
<div className="flex items-center flex-wrap gap-space-sm">
<button className="flex items-center gap-space-xs h-10 px-space-md rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg shadow-sm" id="export-btn">
<span className="material-symbols-outlined text-[18px]">file_download</span>
<span>Export Event Schedule (CSV)</span>
</button>
<button className="flex items-center gap-space-xs h-10 px-space-md rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg shadow-sm" id="status-filter-btn">
<span className="material-symbols-outlined text-[18px]">tune</span>
<span>Filter by Status</span>
</button>
<button className="flex items-center gap-space-xs h-10 px-space-lg rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-medium" id="open-event-drawer-btn">
<span className="material-symbols-outlined text-[20px]">add</span>
<span>+ Add New Event</span>
</button>
</div>
</div>
</div>
{/* Top Database-Driven Metrics Row (Clean Zero-State Live Counters) */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-xl">
{/* Card 1 */}
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Total Supported Events</span>
<div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">directions_run</span>
</div>
</div>
<div className="mt-space-md">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span className="font-label-sm text-label-sm text-outline">verified</span>
</div>
<div className="flex items-center gap-space-xs mt-space-xs text-outline font-body-sm text-body-sm">
<span className="w-2 h-2 rounded-full bg-success"></span>
<span>Live Database Count</span>
</div>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 bg-primary/5 rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
</div>
{/* Card 2 */}
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Upcoming Road Races</span>
<div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">event_upcoming</span>
</div>
</div>
<div className="mt-space-md">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span className="font-label-sm text-label-sm text-outline">in pipeline</span>
</div>
<div className="flex items-center gap-space-xs mt-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[16px] text-outline">info</span>
<span>No active dates scheduled</span>
</div>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 bg-primary/5 rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
</div>
{/* Card 3 */}
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Participatory Role</span>
<div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
<span className="material-symbols-outlined text-[20px]">verified_user</span>
</div>
</div>
<div className="mt-space-md">
<div className="flex items-baseline gap-space-xs">
<span className="font-title-lg text-title-lg font-bold text-primary">Defined Partner</span>
</div>
<div className="flex items-center gap-space-xs mt-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[16px] text-success">handshake</span>
<span>Clear role delineation policy</span>
</div>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 bg-tertiary/5 rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
</div>
{/* Card 4 */}
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
<div className="flex items-start justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Historical Archive</span>
<div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">history</span>
</div>
</div>
<div className="mt-space-md">
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm font-bold text-on-surface">0</span>
<span className="font-label-sm text-label-sm text-outline">Completed</span>
</div>
<div className="flex items-center gap-space-xs mt-space-xs text-outline font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[16px]">folder_off</span>
<span>Awaiting archive entries</span>
</div>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 bg-secondary/5 rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
</div>
</div>
{/* Content & Data Management Container */}
<div className="flex flex-col bg-surface-container-lowest rounded-xl shadow-sm p-space-lg">
{/* Filter, Tabs, & Search Bar Header */}
<div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md pb-space-lg">
{/* Tabs Segment */}
<div className="flex items-center gap-space-xs p-1 rounded-xl bg-surface-container overflow-x-auto">
<button className="px-space-md py-space-xs rounded-lg font-label-md text-label-md font-semibold bg-surface-container-lowest text-primary shadow-sm whitespace-nowrap">
          All Events (0)
        </button>
<button className="px-space-md py-space-xs rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors whitespace-nowrap">
          Upcoming (0)
        </button>
<button className="px-space-md py-space-xs rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors whitespace-nowrap">
          Drafts (0)
        </button>
<button className="px-space-md py-space-xs rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors whitespace-nowrap">
          Past &amp; Archived (0)
        </button>
</div>
{/* Controls: Search & Defined Style's Role Filter */}
<div className="flex flex-col sm:flex-row items-center gap-space-sm w-full lg:w-auto">
{/* Search Input */}
<div className="relative w-full sm:w-80">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
<input className="w-full pl-9 pr-4 py-2 bg-surface-container rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-low transition-colors" placeholder="Search events by title, organizer, or province..." type="text" />
</div>
{/* Role Select Dropdown */}
<div className="relative w-full sm:w-auto">
<select className="appearance-none w-full sm:w-60 bg-surface-container text-on-surface-variant font-label-md text-label-md px-space-md py-2.5 rounded-lg pr-9 focus:outline-none cursor-pointer">
<option value="all">Defined Style&#39;s Role (All Roles)</option>
<option value="organizer">Organizer</option>
<option value="co_organizer">Co-organizer</option>
<option value="supporting_partner">Supporting Partner</option>
<option value="participant">Participant</option>
<option value="warmup_support">Fitness &amp; Warm-up Support</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-[18px]">expand_more</span>
</div>
</div>
</div>
{/* Zero / Empty State Display */}
<div className="flex flex-col items-center justify-center text-center py-space-xl px-space-md rounded-xl bg-surface-container-low my-space-xs">
{/* Decorative Graphic Badge */}
<div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-secondary-container text-primary mb-space-lg shadow-sm">
<svg className="w-14 h-14" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
<path d="M6 18C6 14.6863 8.68629 12 12 12H36C39.3137 12 42 14.6863 42 18V36C42 39.3137 39.3137 42 36 42H12C8.68629 42 6 39.3137 6 36V18Z" stroke="currentColor" stroke-linejoin="round" stroke-width="2.5"></path>
<path d="M14 6V12" stroke="currentColor" stroke-linecap="round" stroke-width="2.5"></path>
<path d="M34 6V12" stroke="currentColor" stroke-linecap="round" stroke-width="2.5"></path>
<path d="M6 20H42" stroke="currentColor" stroke-width="2.5"></path>
<circle cx="24" cy="30" fill="currentColor" opacity="0.3" r="4"></circle>
<path d="M22 28L26 32M26 28L22 32" stroke="currentColor" stroke-linecap="round" stroke-width="2"></path>
</svg>
<div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-md">
<span className="material-symbols-outlined text-[18px]">directions_run</span>
</div>
</div>
<h2 className="font-headline-sm text-headline-sm font-bold text-on-surface max-w-xl">
        No Supported Events or Road Races Scheduled
      </h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-space-xs leading-relaxed">
        Events, road races, marathons, and community walks supported or co-organized by Defined Style will appear here once configured. Defined Style does not claim sole commercial ownership of external athletic events.
      </p>
{/* Institutional Clarification Badge */}
<div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container mt-space-md text-outline font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px] text-primary">policy</span>
<span>Transparent athletic affiliation &amp; partner disclosure active for Zambia</span>
</div>
{/* Action Buttons */}
<div className="flex flex-col sm:flex-row items-center gap-space-md mt-space-lg">
<button className="flex items-center gap-space-xs h-11 px-space-xl rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-semibold" id="empty-create-btn">
<span className="material-symbols-outlined text-[20px]">add_circle</span>
<span>+ Create First Event Entry</span>
</button>
<button className="flex items-center gap-space-xs h-11 px-space-lg rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-medium" id="import-archive-btn">
<span className="material-symbols-outlined text-[20px] text-outline">history_edu</span>
<span>Import Past Event Archive</span>
</button>
</div>
</div>
</div>
{/* Event Configuration Blueprint & Role Selector (Slide-Over Panel / Drawer) */}
<div aria-labelledby="slide-over-title" aria-modal="true" className="fixed inset-0 z-50 overflow-hidden hidden" id="event-drawer" role="dialog">
{/* Backdrop */}
<div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity opacity-0 duration-300" id="drawer-backdrop"></div>
<div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
<div className="w-screen max-w-2xl transform translate-x-full transition-transform duration-300 ease-in-out bg-surface-container-lowest shadow-2xl flex flex-col justify-between" id="drawer-panel">
{/* Drawer Header */}
<div className="p-space-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[20px]">flag_circle</span>
</div>
<div className="flex flex-col">
<h3 className="font-title-lg text-title-lg font-bold text-on-surface" id="slide-over-title">
                Event Configuration Blueprint
              </h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">Role Selector &amp; Multi-Entity Compliance</span>
</div>
</div>
<button className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-colors" id="close-drawer-btn">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
{/* Drawer Scrollable Form Content */}
<div className="p-space-lg overflow-y-auto flex-1 space-y-space-lg">
{/* Important Notice Banner */}
<div className="p-space-md rounded-xl bg-secondary-container text-on-secondary-container flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[20px] mt-0.5">verified</span>
<div className="flex flex-col text-body-sm font-body-sm">
<span className="font-bold">Affiliation Safeguard</span>
<span>Clearly assign Defined Style’s exact role to avoid representing host partner runs as proprietary properties.</span>
</div>
</div>
{/* Section 1: Core Details */}
<div className="flex flex-col gap-space-sm">
<label className="font-label-lg text-label-lg font-semibold text-on-surface flex items-center justify-between">
<span>Event Title <span className="text-error">*</span></span>
<span className="font-label-sm text-label-sm text-outline">Public Name</span>
</label>
<input className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container-low transition-colors" placeholder="e.g. Lusaka City Community 10K Walk" type="text" />
</div>
{/* Section 2: Defined Style's Actual Role (Dropdown) */}
<div className="flex flex-col gap-space-sm p-space-md rounded-xl bg-surface-container-low">
<label className="font-label-lg text-label-lg font-semibold text-primary flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
<span>Defined Style&#39;s Actual Role <span className="text-error">*</span></span>
</label>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Specifies legal attribution and operational commitment on marketing collateral.
            </p>
<div className="relative">
<select className="appearance-none w-full bg-surface-container-lowest text-on-surface font-title-sm text-title-sm px-space-md py-3 rounded-lg pr-10 focus:outline-none cursor-pointer">
<option value="Organizer">Organizer (Sole Lead / Direct Production)</option>
<option selected value="Co-organizer">Co-organizer (Joint Operational Leadership)</option>
<option value="Supporting Partner">Supporting Partner (Branding &amp; Community Alignment)</option>
<option value="Participant">Participant (Member Contingent Delegation)</option>
<option value="Fitness &amp; Warm-up Support">Fitness &amp; Warm-up Support (Official Warm-up &amp; Recovery Partner)</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-primary text-[20px]">expand_more</span>
</div>
</div>
{/* Section 3: Date, Time & Venue */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md font-semibold text-on-surface">Event Date &amp; Time <span className="text-error">*</span></label>
<input className="w-full px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm focus:outline-none" type="datetime-local" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md font-semibold text-on-surface">Venue &amp; Town / Province <span className="text-error">*</span></label>
<input className="w-full px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none" placeholder="e.g. Lusaka Showgrounds, Lusaka, Zambia" type="text" />
</div>
</div>
{/* Section 4: External Organizer / Host Name */}
<div className="flex flex-col gap-space-sm">
<label className="font-label-md text-label-md font-semibold text-on-surface">
              External Organizer / Host Entity Name
            </label>
<input className="w-full px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none" placeholder="e.g. Zambia Amateur Athletics Association / Stanbic Bank" type="text" />
<span className="font-label-sm text-label-sm text-outline">Credit will be visible across race cards and schedule widgets.</span>
</div>
{/* Section 5: Supabase Storage Poster Upload */}
<div className="flex flex-col gap-space-sm">
<label className="font-label-md text-label-md font-semibold text-on-surface flex items-center justify-between">
<span>Featured Poster / Graphic</span>
<span className="font-label-sm text-label-sm text-outline">Supabase Storage Bucket: `event-banners`</span>
</label>
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface-container transition-colors">
<div className="w-12 h-12 rounded-full bg-secondary-container text-primary flex items-center justify-center mb-space-sm">
<span className="material-symbols-outlined text-[24px]">cloud_upload</span>
</div>
<p className="font-label-md text-label-md text-on-surface font-semibold">Click to upload poster or drag and drop</p>
<p className="font-body-sm text-body-sm text-outline mt-0.5">PNG, JPG or WebP (Recommended 1200 x 675px, max 5MB)</p>
</div>
</div>
{/* Section 6: Event Description & Schedule Overview */}
<div className="flex flex-col gap-space-sm">
<label className="font-label-md text-label-md font-semibold text-on-surface">Event Description &amp; Schedule Overview</label>
<textarea className="w-full p-space-md rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none resize-none" placeholder="Detail the itinerary, race categories (5K, 10K, Half Marathon), Defined Style warm-up timing, hydration checkpoints, and bib distribution locations..." rows="4"></textarea>
</div>
{/* Section 7: External Link & Publication Status */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md font-semibold text-on-surface">Registration / RSVP Link</label>
<input className="w-full px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none" placeholder="https://quicket.co.zm/events/..." type="url" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md font-semibold text-on-surface">Publication Status</label>
<div className="relative">
<select className="appearance-none w-full bg-surface-container text-on-surface font-body-sm text-body-sm px-space-md py-2.5 rounded-lg pr-9 focus:outline-none cursor-pointer">
<option value="Draft">Draft (Hidden)</option>
<option value="Scheduled">Scheduled (Auto-Publish)</option>
<option selected value="Published">Published (Live on Web)</option>
<option value="Archived">Archived (Past Event)</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-[18px]">expand_more</span>
</div>
</div>
</div>
</div>
{/* Drawer Footer Actions */}
<div className="p-space-lg bg-surface-container-low flex items-center justify-end gap-space-sm">
<button className="h-10 px-space-lg rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-medium" id="cancel-drawer-btn">
            Cancel
          </button>
<button className="h-10 px-space-xl rounded-full bg-primary-container text-on-primary hover:opacity-95 active:scale-[0.98] transition-all font-label-lg text-label-lg shadow-md font-semibold flex items-center gap-space-xs" id="save-event-btn">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>Save &amp; Publish Blueprint</span>
</button>
</div>
</div>
</div>
</div>
{/* Interactive Slide-over Script */}
<script>
    (function initEventDrawer() {
      const drawer = document.getElementById('event-drawer');
      const backdrop = document.getElementById('drawer-backdrop');
      const panel = document.getElementById('drawer-panel');
      const openBtn = document.getElementById('open-event-drawer-btn');
      const emptyCreateBtn = document.getElementById('empty-create-btn');
      const closeBtn = document.getElementById('close-drawer-btn');
      const cancelBtn = document.getElementById('cancel-drawer-btn');
      const saveBtn = document.getElementById('save-event-btn');

      function openDrawer() {
        drawer.classList.remove('hidden');
        requestAnimationFrame(() => {
          backdrop.classList.remove('opacity-0');
          panel.classList.remove('translate-x-full');
        });
      }

      function closeDrawer() {
        backdrop.classList.add('opacity-0');
        panel.classList.add('translate-x-full');
        setTimeout(() => {
          drawer.classList.add('hidden');
        }, 300);
      }

      if (openBtn) openBtn.addEventListener('click', openDrawer);
      if (emptyCreateBtn) emptyCreateBtn.addEventListener('click', openDrawer);
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      if (cancelBtn) cancelBtn.addEventListener('click', closeDrawer);
      if (backdrop) backdrop.addEventListener('click', closeDrawer);

      if (saveBtn) {
        saveBtn.addEventListener('click', () => {
          const originalText = saveBtn.innerHTML;
          saveBtn.innerHTML = `<span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span><span>Syncing with Supabase...</span>`;
          setTimeout(() => {
            saveBtn.innerHTML = originalText;
            closeDrawer();
          }, 800);
        });
      }
    })();
  </script>
</div>
    </div>
  )
}
