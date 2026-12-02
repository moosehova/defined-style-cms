export const dynamic = 'force-dynamic'

export default function PartnersSponsorsPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Dynamic Route Script / State Simulation */}
<script>
    function toggleDrawer(open) {
      const drawer = document.getElementById('partner-drawer');
      const backdrop = document.getElementById('drawer-backdrop');
      if (open) {
        backdrop.classList.remove('pointer-events-none', 'opacity-0');
        backdrop.classList.add('opacity-100');
        drawer.classList.remove('translate-x-full');
      } else {
        backdrop.classList.remove('opacity-100');
        backdrop.classList.add('pointer-events-none', 'opacity-0');
        drawer.classList.add('translate-x-full');
      }
    }
  </script>
{/* Top Context Header & Actions */}
<div className="flex flex-col gap-space-md mb-space-lg">
{/* Breadcrumbs & Live Indicator */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
<span>CMS Portal</span>
<span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
<span className="font-semibold text-primary">Partners &amp; Sponsors</span>
</div>
<div className="flex items-center gap-space-sm">
<span className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface text-label-sm font-label-sm">
<span className="w-2 h-2 rounded-full bg-success"></span>
<span>Directory Status: <strong>Live</strong></span>
</span>
<button className="flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high text-label-md font-label-md transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">file_download</span>
<span>Export Directory</span>
</button>
</div>
</div>
{/* Page Title & High-impact CTA banner */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="flex flex-col max-w-3xl">
<div className="inline-flex items-center gap-space-xs mb-space-xs">
<span className="text-primary font-label-sm text-label-sm font-semibold tracking-wider uppercase">Institutional Governance</span>
<span className="w-1 h-1 rounded-full bg-outline"></span>
<span className="text-outline font-label-sm text-label-sm">Zambia Fitness Ecosystem</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Verified Partners &amp; Institutional Collaborations</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
          Manage verified community organizations, corporate wellness partners, and athletic supporters. Verified profiles synchronize seamlessly with the public Defined Style directory.
        </p>
</div>
<button className="inline-flex items-center gap-space-xs px-space-lg py-2.5 rounded-full bg-primary-container text-on-primary hover:opacity-95 text-label-lg font-label-lg shadow-md transition-all self-start md:self-auto shrink-0">
<span className="material-symbols-outlined text-[20px]">add</span>
<span>+ Add Verified Partner</span>
</button>
</div>
</div>
{/* Telemetry / Status Strip Bento Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-xl">
{/* Stat 1: Zero Profiles */}
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Verified Partner Profiles</span>
<span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;">handshake</span>
</span>
</div>
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm text-on-surface font-bold tracking-tight">0</span>
<span className="font-label-sm text-label-sm text-outline">Active Records</span>
</div>
<div className="mt-space-sm flex items-center gap-space-xs text-outline font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px] text-success">sync_saved_locally</span>
<span>Clean database sync initialized</span>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-primary/5 pointer-events-none"></div>
</div>
{/* Stat 2: Pending Inquiries */}
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Pending Inquiries</span>
<span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-tertiary">
<span className="material-symbols-outlined text-[18px]">inbox</span>
</span>
</div>
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm text-on-surface font-bold tracking-tight">0</span>
<span className="font-label-sm text-label-sm text-success font-medium">Zero-Inbox</span>
</div>
<div className="mt-space-sm flex items-center gap-space-xs text-outline font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px]">done_all</span>
<span>All portal inquiries reviewed</span>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-secondary/5 pointer-events-none"></div>
</div>
{/* Stat 3: Category Coverage */}
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Classification Types</span>
<span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[18px]">category</span>
</span>
</div>
<div className="flex items-baseline gap-space-xs">
<span className="font-display-sm text-display-sm text-on-surface font-bold tracking-tight">6</span>
<span className="font-label-sm text-label-sm text-outline">Available Taxonomy</span>
</div>
<div className="mt-space-sm flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm truncate">
<span className="text-primary font-semibold">Corporate, Community, Media +3</span>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-primary/5 pointer-events-none"></div>
</div>
{/* Stat 4: Public Visibility */}
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Directory Visibility</span>
<span className="w-8 h-8 rounded-full bg-success/15 flex items-center justify-center text-success">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</span>
</div>
<div className="flex items-baseline gap-space-xs">
<span className="font-title-lg text-title-lg text-on-surface font-bold tracking-tight">Enabled</span>
<span className="font-label-sm text-label-sm text-outline font-medium">Public Node</span>
</div>
<div className="mt-space-sm flex items-center gap-space-xs text-outline font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px] text-primary">cloud_done</span>
<span>Clean fallback active on front-end</span>
</div>
<div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-success/5 pointer-events-none"></div>
</div>
</div>
{/* Primary Workspace Canvas */}
<div className="flex flex-col lg:flex-row gap-space-lg items-start">
{/* Left / Center: Partners Directory Management & Table/Empty Area */}
<div className="flex-1 w-full flex flex-col gap-space-md">
{/* Search, Classification Filter Tabs, and Filter Bar */}
<div className="p-space-sm rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
<div className="flex flex-col md:flex-row items-center justify-between gap-space-sm p-space-xs">
{/* Filter Tabs */}
<div className="flex items-center gap-space-xs overflow-x-auto w-full md:w-auto pb-space-xs md:pb-0">
<button className="px-space-md py-1.5 rounded-lg bg-secondary-container text-on-surface font-label-md text-label-md font-semibold whitespace-nowrap shadow-sm">
              All Partners (0)
            </button>
<button className="px-space-md py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap">
              Corporate (0)
            </button>
<button className="px-space-md py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap">
              Community (0)
            </button>
<button className="px-space-md py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap">
              Event Supporters (0)
            </button>
<button className="px-space-md py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md whitespace-nowrap">
              Wellness &amp; Nutrition (0)
            </button>
</div>
{/* Quick Search */}
<div className="relative w-full md:w-72 shrink-0">
<span className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-2.5">search</span>
<input className="w-full pl-9 pr-space-md py-1.5 rounded-full bg-surface text-on-surface placeholder:text-outline font-body-sm text-body-sm outline-none shadow-sm focus:bg-surface-container-lowest transition-all" placeholder="Search verified organizations..." type="text" />
</div>
</div>
</div>
{/* Main Directory View Container (Empty State) */}
<div className="w-full rounded-2xl bg-surface-container-low p-space-xl md:py-16 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
{/* Subtle Vector Aesthetic Backdrop */}
<div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
<svg className="w-96 h-96 text-primary-fixed-dim" fill="none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
<circle cx="100" cy="100" r="90" stroke="currentColor" stroke-dasharray="4 6" stroke-width="1"></circle>
<circle cx="100" cy="100" r="60" stroke="currentColor" stroke-width="1"></circle>
<path d="M70 100L90 120L130 80" stroke="currentColor" stroke-linecap="round" stroke-width="2"></path>
</svg>
</div>
<div className="relative z-10 flex flex-col items-center max-w-lg">
{/* Rounded Handshake Emblem */}
<div className="w-20 h-20 rounded-2xl bg-surface-container-high shadow-md flex items-center justify-center mb-space-lg text-primary">
<span className="material-symbols-outlined text-[40px]" style="font-variation-settings: &#39;FILL&#39; 1;">assured_workload</span>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm mb-space-sm uppercase tracking-wider font-semibold">
            Institutional Registry
          </span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-space-xs">
            No Verified Partner Profiles Configured
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-lg leading-relaxed">
            Only confirmed, verified institutional partners and community organizations will be displayed publicly. Defined Style maintains an authentic, relationship-first directory without placeholder companies or commercial sponsorship tier pricing.
          </p>
<div className="flex flex-col sm:flex-row items-center gap-space-sm w-full sm:w-auto">
<button className="w-full sm:w-auto flex items-center justify-center gap-space-xs px-space-lg py-2.5 rounded-full bg-primary-container text-on-primary hover:opacity-95 font-label-lg text-label-lg shadow-md transition-all">
<span className="material-symbols-outlined text-[20px]">add_business</span>
<span>+ Add First Verified Partner Organization</span>
</button>
<button className="w-full sm:w-auto flex items-center justify-center gap-space-xs px-space-md py-2.5 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-all">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>Verification Criteria</span>
</button>
</div>
</div>
{/* Footnote Metric Info */}
<div className="mt-space-xl pt-space-md flex flex-wrap items-center justify-center gap-space-lg text-outline font-label-sm text-label-sm relative z-10">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">lock</span> Enterprise Supabase Auth
          </span>
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">folder_special</span> Storage Bucket: <code className="bg-surface-container px-1 py-0.5 rounded text-on-surface">partner-logos</code>
</span>
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">public</span> Sync Frequency: Real-Time
          </span>
</div>
</div>
{/* Quick Guidance & Public Directory Guidelines Card */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm text-primary mb-space-xs">
<span className="material-symbols-outlined text-[20px]">policy</span>
<span className="font-title-sm text-title-sm font-semibold">Integrity Standard</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Partners must have an active Memorandum of Understanding (MoU) or demonstrated physical engagement with Defined Style Zambia.
          </p>
</div>
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm text-primary mb-space-xs">
<span className="material-symbols-outlined text-[20px]">image</span>
<span className="font-title-sm text-title-sm font-semibold">Brand Assets</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            High-resolution vector SVG or transparent PNG logos ensure sharp presentation across mobile apps and widescreen stadium projections.
          </p>
</div>
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm text-primary mb-space-xs">
<span className="material-symbols-outlined text-[20px]">sync_alt</span>
<span className="font-title-sm text-title-sm font-semibold">Live Web Projection</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Profiles toggled with <strong className="text-on-surface">Show on Public Website</strong> instantly hydrate the public Partners directory at definedstylefitness.com.
          </p>
</div>
</div>
</div>
{/* Right Column / Embedded Quick Panel: Form Preview & Guidelines */}
<div className="w-full lg:w-96 shrink-0 flex flex-col gap-space-md">
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">edit_note</span>
<h3 className="font-title-md text-title-md text-on-surface font-semibold">Fast Configuration</h3>
</div>
<span className="px-space-xs py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold uppercase">Drawer Ready</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Click below to launch the partner onboarding workflow or inspect the complete entity schema.
        </p>
<button className="w-full flex items-center justify-center gap-space-xs py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md font-semibold transition-colors">
<span className="material-symbols-outlined text-[18px]">open_in_new</span>
<span>Open Full Editor Drawer</span>
</button>
<div className="p-space-sm rounded-lg bg-surface flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">Required Field Specs</span>
<div className="flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm">
<div className="flex items-center justify-between">
<span>Organization Name</span>
<span className="text-error font-medium">* Required</span>
</div>
<div className="flex items-center justify-between">
<span>Taxonomy Class</span>
<span className="text-error font-medium">* 6 Options</span>
</div>
<div className="flex items-center justify-between">
<span>Vector / Transparent Logo</span>
<span className="text-outline">Max 5MB</span>
</div>
<div className="flex items-center justify-between">
<span>Initiative Scope</span>
<span className="text-outline">2-3 Sentences</span>
</div>
</div>
</div>
</div>
{/* Ecosystem Activity Card */}
<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
<span className="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">Audit &amp; Compliance Trail</span>
<div className="flex items-start gap-space-sm py-space-xs">
<span className="material-symbols-outlined text-success text-[18px] shrink-0 mt-0.5">check_circle</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium leading-tight">Database Cleared for Onboarding</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Prepared schema for Defined Style 2025 cycle.</span>
<span className="font-label-sm text-label-sm text-outline mt-0.5">Today, 08:30 CAT</span>
</div>
</div>
<div className="flex items-start gap-space-sm py-space-xs">
<span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">dns</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium leading-tight">Storage Bucket Linked</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Supabase S3 storage `partner-logos` read/write online.</span>
<span className="font-label-sm text-label-sm text-outline mt-0.5">System automated</span>
</div>
</div>
</div>
</div>
</div>
{/* Slide-Over Drawer Backdrop */}
<div className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-xs z-50 transition-opacity duration-300 opacity-0 pointer-events-none" id="drawer-backdrop"></div>
{/* Add / Edit Partner Modal Drawer */}
<div className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-surface z-50 shadow-2xl transition-transform duration-300 transform translate-x-full flex flex-col justify-between overflow-hidden" id="partner-drawer">
{/* Drawer Header */}
<div className="h-16 px-space-lg flex items-center justify-between bg-surface-container border-b-0 shadow-sm shrink-0">
<div className="flex items-center gap-space-sm">
<span className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[20px]">add_business</span>
</span>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface font-semibold leading-tight">Add Verified Partner Organization</h2>
<span className="font-label-sm text-label-sm text-on-surface-variant leading-tight">Defined Style Institutional Directory Registry</span>
</div>
</div>
<button className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
{/* Drawer Body Form */}
<div className="flex-1 overflow-y-auto p-space-lg flex flex-col gap-space-lg">
{/* Section 1: Core Entity Information */}
<div className="flex flex-col gap-space-sm">
<span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">1. Entity Identification</span>
{/* Organization Name */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
<span>Organization / Institution Name</span>
<span className="text-error">*</span>
</label>
<input className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-high text-on-surface placeholder:text-outline font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. Lusaka Fitness Health Board, Stanbic Zambia, Ministry of Health" type="text" />
</div>
{/* Category Selector */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-1">
<span>Partner Category</span>
<span className="text-error">*</span>
</label>
<div className="relative">
<select className="w-full appearance-none px-space-md py-2.5 rounded-xl bg-surface-container-high text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all cursor-pointer">
<option disabled selected value>Select institutional category...</option>
<option value="corporate">Corporate Wellness Partner</option>
<option value="community">Community &amp; Civic Organization</option>
<option value="event">Marathon &amp; Event Supporter</option>
<option value="wellness">Wellness &amp; Clinical Nutrition Partner</option>
<option value="media">Media &amp; Broadcasting Partner</option>
<option value="equipment">Equipment &amp; Athletic Resource Supporter</option>
</select>
<span className="material-symbols-outlined text-[20px] text-outline absolute right-3 top-3 pointer-events-none">expand_more</span>
</div>
</div>
</div>
{/* Section 2: Logo Asset Upload (Supabase Storage) */}
<div className="flex flex-col gap-space-sm">
<span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">2. Digital Branding</span>
<label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between">
<span>Official Logo</span>
<span className="font-label-sm text-label-sm text-outline">Bucket: partner-logos</span>
</label>
<div className="p-space-lg rounded-xl bg-surface-container flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface-container-high transition-colors group">
<div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-105 transition-transform mb-space-xs">
<span className="material-symbols-outlined text-[24px]">cloud_upload</span>
</div>
<span className="font-label-lg text-label-lg text-on-surface font-semibold">Click to upload or drag logo here</span>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">SVG or High-Res Transparent PNG (1:1 or 16:9 ratio, up to 5MB)</span>
<span className="mt-space-sm inline-flex items-center gap-1 px-space-sm py-0.5 rounded bg-surface-container-highest text-outline font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[14px]">shield</span> Virus scanned via Supabase edge storage
          </span>
</div>
</div>
{/* Section 3: Collaboration Narrative & Coordinates */}
<div className="flex flex-col gap-space-sm">
<span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">3. Partnership Scope</span>
{/* Description */}
<div className="flex flex-col gap-1">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface font-medium">Short Collaboration Description</label>
<span className="font-label-sm text-label-sm text-outline">0 / 250 chars</span>
</div>
<textarea className="w-full p-space-md rounded-xl bg-surface-container-high text-on-surface placeholder:text-outline font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all resize-none" placeholder="Outline the joint health initiative, corporate sponsorship program, or community fitness outreach..." rows="3"></textarea>
<span className="font-body-sm text-body-sm text-on-surface-variant">Recommended: 2-3 sentences providing authentic context for members.</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Website URL */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-medium">Official Website URL</label>
<div className="relative">
<span className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-3">link</span>
<input className="w-full pl-9 pr-space-md py-2.5 rounded-xl bg-surface-container-high text-on-surface placeholder:text-outline font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all" placeholder="https://example.zm" type="url" />
</div>
</div>
{/* Collaboration Term / Year */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-medium">Inception Year / Term</label>
<div className="relative">
<span className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-3">calendar_today</span>
<input className="w-full pl-9 pr-space-md py-2.5 rounded-xl bg-surface-container-high text-on-surface placeholder:text-outline font-body-md text-body-md outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. 2024 - Present" type="text" />
</div>
</div>
</div>
</div>
{/* Section 4: Visibility & Sync Controls */}
<div className="p-space-md rounded-xl bg-surface-container flex items-center justify-between shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[20px]">public</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold leading-tight">Public Directory Visibility</span>
<span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">Publish immediately to the live public portal upon saving.</span>
</div>
</div>
{/* Toggle Switch */}
<label className="relative inline-flex items-center cursor-pointer shrink-0">
<input checked className="sr-only peer" type="checkbox" />
<div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
</label>
</div>
</div>
{/* Drawer Footer Actions */}
<div className="p-space-md bg-surface-container flex items-center justify-between shadow-md shrink-0">
<button className="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container-high font-label-md text-label-md transition-colors">
        Cancel
      </button>
<div className="flex items-center gap-space-sm">
<button className="px-space-md py-2 rounded-full bg-secondary-container text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors">
          Save as Draft
        </button>
<button className="flex items-center gap-space-xs px-space-lg py-2 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md hover:opacity-95 transition-all">
<span className="material-symbols-outlined text-[18px]">publish</span>
<span>Publish to Directory</span>
</button>
</div>
</div>
</div>
</div>
    </div>
  )
}
