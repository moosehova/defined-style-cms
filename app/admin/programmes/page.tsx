// @ts-nocheck
export const dynamic = 'force-dynamic'

const html = `<div class="flex flex-col w-full">
<!-- Subtle decorative ambient canvas accents -->
<div class="relative w-full px-margin-lg py-space-xl overflow-hidden">
<div class="absolute -top-24 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
<div class="absolute top-1/2 -right-20 w-80 h-80 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none"></div>
<div class="max-w-[1280px] mx-auto flex flex-col gap-space-xl relative z-10">
<!-- Executive Header Section -->
<section class="flex flex-col xl:flex-row xl:items-end justify-between gap-space-lg">
<div class="flex flex-col gap-space-xs max-w-2xl">
<div class="flex items-center gap-space-xs text-primary font-label-md text-label-md uppercase tracking-wider">
<span class="material-symbols-outlined text-[16px]">model_training</span>
<span>Curriculum &amp; Public Offerings</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">
            Public Fitness Programmes Manager
          </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Curate, reorder, publish, and manage all core fitness and movement programmes displayed on the public website (<code class="bg-surface-container-high px-space-xs py-0.5 rounded text-on-surface font-mono text-body-sm">/programmes</code>).
          </p>
</div>
<!-- Master Action Controls -->
<div class="flex flex-wrap items-center gap-space-sm">
<a class="h-10 px-space-md rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all flex items-center gap-space-xs font-label-lg text-label-lg shadow-sm" href="#" target="_blank">
<span class="material-symbols-outlined text-[18px]">visibility</span>
<span>Preview Programmes Page</span>
</a>
<button class="h-10 px-space-md rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed-dim transition-all flex items-center gap-space-xs font-label-lg text-label-lg shadow-sm" id="toggle-reorder-btn">
<span class="material-symbols-outlined text-[18px]">swap_vert</span>
<span id="reorder-text">Reorder Programmes</span>
</button>
<button class="h-10 px-6 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-all flex items-center gap-space-xs font-label-lg text-label-lg shadow-md hover:shadow-lg">
<span class="material-symbols-outlined text-[20px]">add</span>
<span>+ Create New Programme</span>
</button>
</div>
</section>
<!-- KPI Metrics Row -->
<section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
<!-- Metric 1 -->
<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="absolute right-3 top-3 opacity-10 group-hover:opacity-20 transition-opacity">
<span class="material-symbols-outlined text-[64px] text-primary">fitness_center</span>
</div>
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Programmes</span>
<span class="h-2 w-2 rounded-full bg-primary"></span>
</div>
<div class="mt-space-md">
<div class="font-display-sm text-display-sm font-bold text-on-surface">04</div>
<div class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Configured modules active in system</div>
</div>
</div>
<!-- Metric 2 -->
<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="absolute right-3 top-3 opacity-10 group-hover:opacity-20 transition-opacity">
<span class="material-symbols-outlined text-[64px] text-success">public</span>
</div>
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Published Online</span>
<span class="inline-flex items-center gap-1 font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success font-semibold">100% Live</span>
</div>
<div class="mt-space-md">
<div class="font-display-sm text-display-sm font-bold text-on-surface">04</div>
<div class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Visible on public site immediately</div>
</div>
</div>
<!-- Metric 3 -->
<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="absolute right-3 top-3 opacity-10 group-hover:opacity-20 transition-opacity">
<span class="material-symbols-outlined text-[64px] text-tertiary">edit_document</span>
</div>
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Draft Programmes</span>
<span class="inline-flex items-center gap-1 font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant">Cleared</span>
</div>
<div class="mt-space-md">
<div class="font-display-sm text-display-sm font-bold text-on-surface">00</div>
<div class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Draft queue clean &amp; reviewed</div>
</div>
</div>
<!-- Metric 4 -->
<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div class="absolute right-3 top-3 opacity-10 group-hover:opacity-20 transition-opacity">
<span class="material-symbols-outlined text-[64px] text-secondary">groups</span>
</div>
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Default Access</span>
<span class="material-symbols-outlined text-primary text-[18px]">verified</span>
</div>
<div class="mt-space-md">
<div class="font-title-lg text-title-lg font-bold text-on-surface tracking-tight">Inclusive &amp; Accessible</div>
<div class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Community &amp; corporate reach nationwide</div>
</div>
</div>
</section>
<!-- Main Management Canvas with Drag-to-Reorder -->
<section class="bg-surface-container-lowest rounded-2xl shadow-sm p-space-lg flex flex-col gap-space-lg">
<!-- Table Control Toolbar -->
<div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
<div class="flex items-center gap-space-sm flex-wrap">
<div class="relative flex-1 sm:w-80">
<span class="material-symbols-outlined absolute left-3 top-2.5 text-outline text-[18px]">search</span>
<input class="w-full bg-surface-container-low pl-10 pr-space-md py-2 rounded-xl font-body-sm text-body-sm text-on-surface placeholder-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary shadow-inner" id="programme-search" placeholder="Filter programmes by title or category..." type="text">
</div>
<div class="flex items-center gap-space-xs">
<span class="font-label-sm text-label-sm text-outline px-space-xs">FILTER:</span>
<button class="h-8 px-space-sm rounded-lg bg-secondary-container text-on-surface font-label-md text-label-md flex items-center gap-1">
<span>All Categories</span>
<span class="material-symbols-outlined text-[16px]">arrow_drop_down</span>
</button>
</div>
</div>
<div class="flex items-center justify-between md:justify-end gap-space-md">
<span class="hidden text-primary font-label-md text-label-md px-3 py-1 rounded-full bg-primary-fixed flex items-center gap-1 animate-pulse" id="reorder-status-badge">
<span class="material-symbols-outlined text-[16px]">drag_indicator</span> Reorder Mode Active (Drag to arrange)
            </span>
<div class="font-label-sm text-label-sm text-outline">
              Showing <span class="font-bold text-on-surface">4 of 4</span> core offerings
            </div>
</div>
</div>
<!-- Programmes Master Table -->
<div class="overflow-x-auto">
<div class="min-w-[1020px] flex flex-col gap-space-xs" id="programme-list">
<!-- Table Header -->
<div class="grid grid-cols-12 px-space-md py-space-sm bg-surface-container-low rounded-lg font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold items-center">
<div class="col-span-1 flex items-center gap-1">
<span>#</span>
<span>Order</span>
</div>
<div class="col-span-4">Programme Title &amp; Description</div>
<div class="col-span-2">Category</div>
<div class="col-span-2">Access / Pricing</div>
<div class="col-span-1 text-center">Status</div>
<div class="col-span-2 text-right pr-space-sm">Actions</div>
</div>
<!-- Row 1: Aerobics Mania -->
<div class="programme-row grid grid-cols-12 px-space-md py-space-md bg-surface hover:bg-surface-container-low rounded-xl items-center transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.02)] cursor-grab active:cursor-grabbing group" data-id="1" draggable="true">
<!-- Order & Drag handle -->
<div class="col-span-1 flex items-center gap-space-xs">
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">drag_indicator</span>
<span class="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center font-label-md text-label-md font-semibold text-on-surface">1</span>
</div>
<!-- Title, Excerpt, Thumb -->
<div class="col-span-4 flex items-center gap-space-md pr-space-md">
<div class="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 shadow-sm bg-surface-container-high">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="High energy mass aerobic fitness session at Lusaka national stadium with energetic Zambian fitness coaches on stage and large crowd synchronised in sportswear" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">Aerobics Mania Public Sessions</span>
<span class="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">High-cadence synchronised cardio, step, and resistance sets guided by master trainers.</span>
</div>
</div>
<!-- Category -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-medium">Flagship Community</span>
</div>
<!-- Access / Pricing -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-success/15 text-success font-semibold flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span>
                  Free Community Session
                </span>
</div>
<!-- Status & Toggle -->
<div class="col-span-1 flex flex-col items-center justify-center gap-1">
<label class="relative inline-flex items-center cursor-pointer">
<input checked class="sr-only peer" type="checkbox">
<div class="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
<span class="font-label-sm text-[10px] text-success font-semibold uppercase">Published</span>
</div>
<!-- Actions -->
<div class="col-span-2 flex items-center justify-end gap-space-xs">
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Programme">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Manage Media">
<span class="material-symbols-outlined text-[18px]">photo_library</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-error transition-colors" title="Hide Programme">
<span class="material-symbols-outlined text-[18px]">visibility_off</span>
</button>
</div>
</div>
<!-- Row 2: Corporate Wellness Packages -->
<div class="programme-row grid grid-cols-12 px-space-md py-space-md bg-surface hover:bg-surface-container-low rounded-xl items-center transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.02)] cursor-grab active:cursor-grabbing group" data-id="2" draggable="true">
<!-- Order & Drag handle -->
<div class="col-span-1 flex items-center gap-space-xs">
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">drag_indicator</span>
<span class="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center font-label-md text-label-md font-semibold text-on-surface">2</span>
</div>
<!-- Title, Excerpt, Thumb -->
<div class="col-span-4 flex items-center gap-space-md pr-space-md">
<div class="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 shadow-sm bg-surface-container-high">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="Corporate office wellness stretching session in Lusaka Zambia with professional employees in smart athletic attire guided by corporate ergonomics specialist" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">Corporate Wellness Packages</span>
<span class="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">Holistic biometric health screening, executive desk posture regimes, and stress-reduction programmes.</span>
</div>
</div>
<!-- Category -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-medium">Enterprise &amp; B2B</span>
</div>
<!-- Access / Pricing -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface font-semibold flex items-center gap-1">
<span class="material-symbols-outlined text-[14px] text-primary">contract</span>
                  Custom Retainer
                </span>
</div>
<!-- Status & Toggle -->
<div class="col-span-1 flex flex-col items-center justify-center gap-1">
<label class="relative inline-flex items-center cursor-pointer">
<input checked class="sr-only peer" type="checkbox">
<div class="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
<span class="font-label-sm text-[10px] text-success font-semibold uppercase">Published</span>
</div>
<!-- Actions -->
<div class="col-span-2 flex items-center justify-end gap-space-xs">
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Programme">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Manage Media">
<span class="material-symbols-outlined text-[18px]">photo_library</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-error transition-colors" title="Hide Programme">
<span class="material-symbols-outlined text-[18px]">visibility_off</span>
</button>
</div>
</div>
<!-- Row 3: Marathons & Supported Road Races -->
<div class="programme-row grid grid-cols-12 px-space-md py-space-md bg-surface hover:bg-surface-container-low rounded-xl items-center transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.02)] cursor-grab active:cursor-grabbing group" data-id="3" draggable="true">
<!-- Order & Drag handle -->
<div class="col-span-1 flex items-center gap-space-xs">
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">drag_indicator</span>
<span class="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center font-label-md text-label-md font-semibold text-on-surface">3</span>
</div>
<!-- Title, Excerpt, Thumb -->
<div class="col-span-4 flex items-center gap-space-md pr-space-md">
<div class="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 shadow-sm bg-surface-container-high">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="Vibrant Lusaka city marathon race start line with runners in branded athletic wear celebrating under bright morning Zambian sunlight" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">Marathons &amp; Supported Road Races</span>
<span class="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">Full-scale road races from 5km community fun-runs to half marathons with participatory warm-up coaching.</span>
</div>
</div>
<!-- Category -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-medium">Endurance &amp; Race</span>
</div>
<!-- Access / Pricing -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface font-semibold flex items-center gap-1">
<span class="material-symbols-outlined text-[14px] text-tertiary">handshake</span>
                  Partner Co-organized
                </span>
</div>
<!-- Status & Toggle -->
<div class="col-span-1 flex flex-col items-center justify-center gap-1">
<label class="relative inline-flex items-center cursor-pointer">
<input checked class="sr-only peer" type="checkbox">
<div class="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
<span class="font-label-sm text-[10px] text-success font-semibold uppercase">Published</span>
</div>
<!-- Actions -->
<div class="col-span-2 flex items-center justify-end gap-space-xs">
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Programme">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Manage Media">
<span class="material-symbols-outlined text-[18px]">photo_library</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-error transition-colors" title="Hide Programme">
<span class="material-symbols-outlined text-[18px]">visibility_off</span>
</button>
</div>
</div>
<!-- Row 4: Community Outreach Workouts -->
<div class="programme-row grid grid-cols-12 px-space-md py-space-md bg-surface hover:bg-surface-container-low rounded-xl items-center transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.02)] cursor-grab active:cursor-grabbing group" data-id="4" draggable="true">
<!-- Order & Drag handle -->
<div class="col-span-1 flex items-center gap-space-xs">
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">drag_indicator</span>
<span class="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center font-label-md text-label-md font-semibold text-on-surface">4</span>
</div>
<!-- Title, Excerpt, Thumb -->
<div class="col-span-4 flex items-center gap-space-md pr-space-md">
<div class="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 shadow-sm bg-surface-container-high">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="Community park outdoor group fitness workout in Lusaka Zambia on green lawn with smiling participants exercising with bodyweight movements" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">Community Outreach Workouts</span>
<span class="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">Free civic weekend sessions breaking fitness barriers with open-air calisthenics in public parks.</span>
</div>
</div>
<!-- Category -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-secondary-fixed-dim text-on-surface font-medium">Civic &amp; Outreach</span>
</div>
<!-- Access / Pricing -->
<div class="col-span-2 flex items-center">
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-success/15 text-success font-semibold flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-success"></span>
                  Free / Open
                </span>
</div>
<!-- Status & Toggle -->
<div class="col-span-1 flex flex-col items-center justify-center gap-1">
<label class="relative inline-flex items-center cursor-pointer">
<input checked class="sr-only peer" type="checkbox">
<div class="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
<span class="font-label-sm text-[10px] text-success font-semibold uppercase">Published</span>
</div>
<!-- Actions -->
<div class="col-span-2 flex items-center justify-end gap-space-xs">
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Programme">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Manage Media">
<span class="material-symbols-outlined text-[18px]">photo_library</span>
</button>
<button class="p-2 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-error transition-colors" title="Hide Programme">
<span class="material-symbols-outlined text-[18px]">visibility_off</span>
</button>
</div>
</div>
</div>
</div>
<!-- Table Footer / Reorder Persistence Info -->
<div class="pt-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm">
<div class="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span class="material-symbols-outlined text-outline text-[18px]">info</span>
<span>Display order dictates top-to-bottom arrangement on the client portal.</span>
</div>
<button class="h-9 px-space-md rounded-full bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md font-semibold flex items-center gap-1 shadow-sm" id="save-order-btn">
<span class="material-symbols-outlined text-[16px]">save</span>
<span>Save Sequence</span>
</button>
</div>
</section>
<!-- Contextual Quick Action / Media Guidance Bento -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<!-- Card 1: Aerobics mania sync -->
<div class="bg-surface-container-low rounded-2xl p-space-lg flex flex-col justify-between shadow-sm">
<div class="flex flex-col gap-space-xs">
<div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-[20px]">sync</span>
</div>
<h3 class="font-title-md text-title-md font-semibold text-on-surface mt-space-xs">Direct Schedule Sync</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant">Changes here propagate to mobile registration kiosks and weekly Zambian community calendars automatically.</p>
</div>
<a class="mt-space-md font-label-md text-label-md text-primary font-semibold flex items-center gap-1 hover:underline" href="#">
<span>View sync logs</span>
<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
<!-- Card 2: Imagery standard -->
<div class="bg-surface-container-low rounded-2xl p-space-lg flex flex-col justify-between shadow-sm">
<div class="flex flex-col gap-space-xs">
<div class="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-[20px]">photo_camera</span>
</div>
<h3 class="font-title-md text-title-md font-semibold text-on-surface mt-space-xs">16:9 Landscape Assets</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant">Recommended 1920x1080px WebP photography featuring certified instructors wearing Defined Style official gear.</p>
</div>
<a class="mt-space-md font-label-md text-label-md text-primary font-semibold flex items-center gap-1 hover:underline" href="#">
<span>Open Media Library</span>
<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
<!-- Card 3: Direct Quick Trigger banner -->
<div class="bg-primary text-on-primary rounded-2xl p-space-lg flex flex-col justify-between shadow-md relative overflow-hidden">
<div class="absolute -right-8 -bottom-8 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
<div class="flex flex-col gap-space-xs relative z-10">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-primary-container font-semibold">Immediate Action</span>
<h3 class="font-headline-sm text-headline-sm font-semibold tracking-tight">Need a special outreach sprint?</h3>
<p class="font-body-sm text-body-sm text-on-primary/80">Deploy seasonal marathons, corporate wellness tiers or holiday aerobics bootcamps.</p>
</div>
<button class="mt-space-md h-10 px-space-md rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg font-bold hover:bg-surface-container-low transition-all self-start flex items-center gap-1 shadow">
<span class="material-symbols-outlined text-[18px]">add_circle</span>
<span>Quick Add Programme</span>
</button>
</div>
</section>
</div>
</div>
<!-- Structured Modal / Slide-out Drawer for Create/Edit Programme -->
<div class="fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm hidden flex items-center justify-center p-space-md" id="programme-modal">
<div class="bg-surface-container-lowest w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[921px] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
<!-- Modal Header -->
<div class="px-space-lg py-space-md bg-surface-container-low flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[20px]">edit_note</span>
</div>
<div class="flex flex-col">
<h2 class="font-title-md text-title-md font-bold text-on-surface">Programme Editor</h2>
<span class="font-label-sm text-label-sm text-on-surface-variant">Configure public facing syllabus details and engagement model</span>
</div>
</div>
<button class="p-1 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-[22px]">close</span>
</button>
</div>
<!-- Modal Body (Form Fields) -->
<div class="p-space-lg overflow-y-auto flex flex-col gap-space-lg">
<!-- Row: Title & Slug -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md font-semibold text-on-surface">Programme Title</label>
<input class="bg-surface-container-high px-space-md py-2.5 rounded-xl font-body-md text-body-md text-on-surface placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary shadow-inner" placeholder="e.g. Master High-Intensity Aerobics" type="text" value="Aerobics Mania Public Sessions">
</div>
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md font-semibold text-on-surface">URL Slug</label>
<div class="flex items-center bg-surface-container-high rounded-xl overflow-hidden px-space-md">
<span class="font-body-sm text-body-sm text-outline select-none">/programmes/</span>
<input class="w-full bg-transparent py-2.5 font-body-md text-body-md text-on-surface placeholder-outline focus:outline-none" placeholder="aerobics-mania" type="text" value="aerobics-mania">
</div>
</div>
</div>
<!-- Row: Category & Access/Pricing Model -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md font-semibold text-on-surface">Programme Category</label>
<select class="bg-surface-container-high px-space-md py-2.5 rounded-xl font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-inner">
<option selected>Flagship Community</option>
<option>Enterprise &amp; B2B</option>
<option>Endurance &amp; Race</option>
<option>Civic &amp; Outreach</option>
<option>Youth &amp; High Performance</option>
</select>
</div>
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md font-semibold text-on-surface">Access &amp; Pricing Structure</label>
<select class="bg-surface-container-high px-space-md py-2.5 rounded-xl font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-inner">
<option selected>Free Community Session</option>
<option>Custom Retainer (Corporate)</option>
<option>Partner Co-organized</option>
<option>Subsidized Ticketed</option>
<option>Complimentary Civic Pass</option>
</select>
</div>
</div>
<!-- Short Description -->
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md font-semibold text-on-surface">Short Summary / Excerpt (List view &amp; Meta description)</label>
<textarea class="bg-surface-container-high p-space-md rounded-xl font-body-md text-body-md text-on-surface placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary shadow-inner" placeholder="Provide a concise 1-2 sentence overview for the programme card..." rows="2">High-cadence synchronised cardio, step, and resistance sets guided by master trainers.</textarea>
<span class="font-label-sm text-label-sm text-outline self-end">86 / 150 characters</span>
</div>
<!-- Full Details Rich Area -->
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between">
<label class="font-label-md text-label-md font-semibold text-on-surface">Comprehensive Syllabus &amp; Participant Overview</label>
<div class="flex items-center gap-1 text-outline">
<button class="p-1 hover:text-on-surface rounded"><span class="material-symbols-outlined text-[16px]">format_bold</span></button>
<button class="p-1 hover:text-on-surface rounded"><span class="material-symbols-outlined text-[16px]">format_italic</span></button>
<button class="p-1 hover:text-on-surface rounded"><span class="material-symbols-outlined text-[16px]">format_list_bulleted</span></button>
</div>
</div>
<textarea class="bg-surface-container-high p-space-md rounded-xl font-body-md text-body-md text-on-surface placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary shadow-inner" placeholder="Detailed schedule, target fitness prerequisites, clothing guidance, and instructor certifications..." rows="4">Our flagship weekly mass workout combines cardiovascular endurance with vibrant afro-beat rhythm training. Free and open to all age demographics across Lusaka.</textarea>
</div>
<!-- Media Selector from Media Library -->
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md font-semibold text-on-surface">Featured Hero Image</label>
<div class="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl">
<div class="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest shadow-sm">
<img class="w-full h-full object-cover" data-alt="Zambian fitness instructors on stage guiding a crowded stadium aerobics session under morning sky" src="/placeholder.jpg">
</div>
<div class="flex flex-col flex-1 min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface truncate">aerobics_mania_lusaka_stadium.webp</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">1920 × 1080 px • 420 KB</span>
</div>
<button class="px-space-md py-2 rounded-full bg-secondary-container text-on-secondary-fixed font-label-md text-label-md font-semibold hover:bg-secondary-fixed-dim transition-colors flex items-center gap-1 shadow-sm" type="button">
<span class="material-symbols-outlined text-[18px]">photo_library</span>
<span>Change Media</span>
</button>
</div>
</div>
<!-- Visibility Checkbox & Options -->
<div class="flex items-center justify-between p-space-md bg-surface-container-low rounded-xl">
<div class="flex items-center gap-space-sm">
<input checked class="w-5 h-5 rounded text-primary focus:ring-primary rounded-lg cursor-pointer" id="public-visible-check" type="checkbox">
<div class="flex flex-col">
<label class="font-title-sm text-title-sm font-semibold text-on-surface cursor-pointer" for="public-visible-check">Visible to Public Visitors</label>
<span class="font-body-sm text-body-sm text-on-surface-variant">Immediately indexes in the global programmes search and listing directory.</span>
</div>
</div>
<span class="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-success/15 text-success font-bold uppercase tracking-wider">Live Active</span>
</div>
</div>
<!-- Modal Actions Footer -->
<div class="px-space-lg py-space-md bg-surface-container-low flex items-center justify-between">
<button class="px-space-md py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high transition-colors" type="button">
          Cancel
        </button>
<div class="flex items-center gap-space-sm">
<button class="px-space-md py-2 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors shadow-sm" type="button">
            Save as Draft
          </button>
<button class="px-6 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-all shadow-md" type="button">
            Save &amp; Publish Programme
          </button>
</div>
</div>
</div>
</div>
<!-- Inline Vanilla Interaction Script for Table Search and Reordering Experience -->

</div>`

export default function ProgrammesPage() {
  return (
    <div
      className="flex flex-col w-full pb-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
