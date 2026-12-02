// @ts-nocheck
export const dynamic = 'force-dynamic'

const html = `<div class="flex flex-col w-full gap-space-lg">
<!-- Top Navigation & Action Deck -->
<div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div class="flex flex-col gap-space-xs">
<nav class="flex items-center gap-space-xs font-label-sm text-label-sm text-outline">
<span class="hover:text-primary cursor-pointer transition-colors">CMS Portal</span>
<span class="material-symbols-outlined text-[14px]">chevron_right</span>
<span class="text-on-surface font-semibold">News &amp; Media</span>
</nav>
<div class="flex items-center gap-space-sm">
<h1 class="font-headline-md text-headline-md text-on-surface tracking-tight font-semibold">Editorial &amp; Publications</h1>
<span class="inline-flex items-center gap-space-xs px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm shadow-sm">
<span class="w-2 h-2 rounded-full bg-success"></span>
          Supabase Connected
        </span>
</div>
</div>
<div class="flex items-center gap-space-sm flex-wrap">
<div class="relative">
<button class="flex items-center gap-space-xs px-space-md h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors font-label-lg text-label-lg" id="bulkActionsBtn">
<span class="material-symbols-outlined text-[18px]">select_check_box</span>
<span>Bulk Actions</span>
<span class="material-symbols-outlined text-[18px]">expand_more</span>
</button>
</div>
<button class="flex items-center gap-space-xs px-space-md h-10 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-variant transition-colors font-label-lg text-label-lg">
<span class="material-symbols-outlined text-[18px]">category</span>
<span>Categories (6)</span>
</button>
<button class="flex items-center gap-space-xs px-space-lg h-10 rounded-full bg-primary-container text-on-primary shadow-md hover:shadow-lg hover:brightness-105 active:scale-[0.99] transition-all font-label-lg text-label-lg font-medium">
<span class="material-symbols-outlined text-[20px]">add</span>
<span>Create New Article</span>
</button>
</div>
</div>
<!-- Editorial Performance Metrics Band -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
<div class="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary-container/10 blur-xl pointer-events-none"></div>
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Articles Status</span>
<div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-primary-container">
<span class="material-symbols-outlined text-[18px]">library_books</span>
</div>
</div>
<div class="flex items-baseline gap-space-sm mt-space-md">
<span class="font-display-sm text-display-sm font-semibold text-on-surface">17</span>
<span class="font-label-sm text-label-sm text-outline">Total records</span>
</div>
<div class="flex items-center gap-space-xs mt-space-sm pt-space-sm border-t border-transparent bg-surface-container-highest/40 p-2 rounded-lg font-label-sm text-label-sm text-on-surface-variant">
<span class="text-success font-semibold">14 Live</span>
<span class="text-outline">/</span>
<span class="text-warning font-semibold">2 Drafts</span>
<span class="text-outline">/</span>
<span class="text-primary font-semibold">1 Queued</span>
</div>
</div>
<div class="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Top Vertical</span>
<div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
<span class="material-symbols-outlined text-[18px]">local_fire_department</span>
</div>
</div>
<div class="mt-space-md">
<div class="flex items-center gap-space-xs">
<span class="font-title-lg text-title-lg font-bold text-on-surface">Aerobics Mania</span>
</div>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-1">Generates 62% of website direct traffic</p>
</div>
<div class="w-full bg-surface-container-highest h-2 rounded-full mt-space-md overflow-hidden">
<div class="bg-primary-container h-full rounded-full" style="width: 62%;"></div>
</div>
</div>
<div class="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Monthly Readership</span>
<div class="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined text-[18px]">trending_up</span>
</div>
</div>
<div class="flex items-baseline gap-space-sm mt-space-md">
<span class="font-display-sm text-display-sm font-semibold text-on-surface">48.2k</span>
<span class="inline-flex items-center text-success font-label-sm text-label-sm font-semibold">
<span class="material-symbols-outlined text-[16px]">arrow_upward</span>
          +18.4%
        </span>
</div>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-space-sm">Unique readers across Zambia &amp; SADC</p>
</div>
<div class="p-space-lg rounded-xl bg-primary-container text-on-primary shadow-sm flex flex-col justify-between relative overflow-hidden">
<div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md uppercase tracking-wider text-on-primary-container font-semibold">Fast Publish</span>
<span class="material-symbols-outlined text-[20px] text-on-primary-container">speed</span>
</div>
<div class="mt-space-sm">
<span class="font-title-md text-title-md font-semibold text-on-primary block">Weekend Flash Recap</span>
<p class="font-body-sm text-body-sm text-on-primary-container mt-1 line-clamp-2">Drop photo bundles from Lusaka fitness parks directly into the community stream.</p>
</div>
<button class="mt-space-md inline-flex items-center justify-between px-space-md py-2 rounded-full bg-white text-primary font-label-md text-label-md font-semibold hover:bg-surface-container-high transition-colors">
<span>Instant Draft</span>
<span class="material-symbols-outlined text-[16px]">bolt</span>
</button>
</div>
</div>
<!-- Primary Content Grid: Tabs + Table Layout -->
<div class="flex flex-col bg-surface-container-low rounded-2xl shadow-sm p-space-md gap-space-md">
<!-- Tabbed Navigation Bar -->
<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-space-sm border-b border-surface-container-highest">
<div class="flex items-center gap-space-xs overflow-x-auto">
<button class="px-space-md py-2 rounded-full bg-surface-container-highest text-on-surface font-label-md text-label-md font-semibold whitespace-nowrap shadow-sm">
          All Articles (17)
        </button>
<button class="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Published (14)
        </button>
<button class="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Drafts (2)
        </button>
<button class="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Scheduled (1)
        </button>
<button class="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Archived
        </button>
</div>
<div class="flex items-center gap-space-sm text-outline font-label-sm text-label-sm">
<span>Last synced: <strong>2 mins ago</strong></span>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors" title="Sync now">
<span class="material-symbols-outlined text-[18px]">sync</span>
</button>
</div>
</div>
<!-- Advanced Filter Controls -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-space-sm items-center">
<div class="md:col-span-5 relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
<input class="w-full h-11 pl-10 pr-space-md rounded-xl bg-surface-container font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition-all" placeholder="Search by article headline, tag, or excerpt..." type="text">
</div>
<div class="md:col-span-4 relative">
<select class="w-full h-11 px-space-md rounded-xl bg-surface-container font-body-sm text-body-sm text-on-surface border-none outline-none appearance-none cursor-pointer">
<option value>All Categories (6 Active)</option>
<option value="aerobics-mania">Aerobics Mania</option>
<option value="org-updates">Organization Updates</option>
<option value="events-marathons">Events &amp; Marathons</option>
<option value="community">Community Activities</option>
<option value="corp-wellness">Corporate Wellness</option>
<option value="announcements">Announcements</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">expand_more</span>
</div>
<div class="md:col-span-3 relative">
<select class="w-full h-11 px-space-md rounded-xl bg-surface-container font-body-sm text-body-sm text-on-surface border-none outline-none appearance-none cursor-pointer">
<option value>All Authors</option>
<option value="makungo">Makungo Muyembe</option>
<option value="editorial">Editorial Team</option>
<option value="guest">Guest Columnist</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">person</span>
</div>
</div>
<!-- Mobile Article Cards (md:hidden) -->
<div class="md:hidden flex flex-col divide-y divide-surface-container-highest rounded-xl bg-surface-container-lowest overflow-hidden">
<div class="flex items-center gap-space-sm px-space-md py-space-sm bg-surface-container">
<input class="w-4 h-4 rounded accent-primary-container" type="checkbox">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Select All Articles</span>
<span class="ml-auto font-label-sm text-label-sm text-outline">4 shown</span>
</div>
<!-- Mobile Card 1 -->
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-lowest">
<div class="flex items-center gap-space-sm">
<input class="w-4 h-4 rounded accent-primary-container flex-shrink-0" type="checkbox">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold whitespace-nowrap">Aerobics Mania</span>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container/15 text-primary-container font-label-sm text-label-sm font-bold ml-auto"><span class="material-symbols-outlined text-[14px]">schedule</span>Scheduled</span>
</div>
<div class="flex gap-space-md">
<div class="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest"><img class="w-full h-full object-cover" src="/placeholder.jpg"></div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface line-clamp-2">Copperbelt Aerobics Tour Announced for Q3</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe.</p>
<div class="flex items-center gap-1 mt-space-xs text-outline font-label-sm text-label-sm"><span class="material-symbols-outlined text-[14px]">calendar_today</span><span>Oct 12, 2024 • 4 min read</span></div>
</div>
</div>
<div class="flex items-center justify-between pt-space-xs border-t border-surface-container">
<div class="flex items-center gap-space-xs flex-1 min-w-0">
<div class="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold flex-shrink-0">MM</div>
<div class="flex flex-col min-w-0"><span class="font-label-md text-label-md text-on-surface font-medium leading-none truncate">Makungo Muyembe</span><span class="font-label-sm text-label-sm text-outline truncate">Admin • Queued for 09:00</span></div>
</div>
<div class="inline-flex items-center gap-1">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Edit"><span class="material-symbols-outlined text-[18px]">edit</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Preview"><span class="material-symbols-outlined text-[18px]">visibility</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Duplicate"><span class="material-symbols-outlined text-[18px]">content_copy</span></button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline" title="Archive"><span class="material-symbols-outlined text-[18px]">archive</span></button>
</div>
</div>
</div>
<!-- Mobile Card 2 -->
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-lowest">
<div class="flex items-center gap-space-sm">
<input class="w-4 h-4 rounded accent-primary-container flex-shrink-0" type="checkbox">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold whitespace-nowrap">Corporate Wellness</span>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-bold ml-auto"><span class="material-symbols-outlined text-[14px]">check_circle</span>Published</span>
</div>
<div class="flex gap-space-md">
<div class="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest"><img class="w-full h-full object-cover" src="/placeholder.jpg"></div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface line-clamp-2">Transforming Executive Health: Our Lusaka Corporate Series</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Reviewing outcomes from our 12-week comprehensive cardiovascular and ergonomics wellness module delivered to regional financial hubs.</p>
<div class="flex items-center gap-1 mt-space-xs text-outline font-label-sm text-label-sm"><span class="material-symbols-outlined text-[14px]">calendar_today</span><span>Sep 28, 2024 • 6 min read</span></div>
</div>
</div>
<div class="flex items-center justify-between pt-space-xs border-t border-surface-container">
<div class="flex items-center gap-space-xs flex-1 min-w-0">
<div class="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold flex-shrink-0">ET</div>
<div class="flex flex-col min-w-0"><span class="font-label-md text-label-md text-on-surface font-medium leading-none truncate">Editorial Team</span><span class="font-label-sm text-label-sm text-outline truncate">Contributor • 12,480 reads</span></div>
</div>
<div class="inline-flex items-center gap-1">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Edit"><span class="material-symbols-outlined text-[18px]">edit</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Preview"><span class="material-symbols-outlined text-[18px]">visibility</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Duplicate"><span class="material-symbols-outlined text-[18px]">content_copy</span></button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline" title="Archive"><span class="material-symbols-outlined text-[18px]">archive</span></button>
</div>
</div>
</div>
<!-- Mobile Card 3 -->
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-lowest">
<div class="flex items-center gap-space-sm">
<input class="w-4 h-4 rounded accent-primary-container flex-shrink-0" type="checkbox">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold whitespace-nowrap">Events &amp; Marathons</span>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-bold ml-auto"><span class="material-symbols-outlined text-[14px]">check_circle</span>Published</span>
</div>
<div class="flex gap-space-md">
<div class="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest"><img class="w-full h-full object-cover" src="/placeholder.jpg"></div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface line-clamp-2">Over 2,500 Runners Cross the 2024 Independence Marathon Line</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Full race breakdown, age-bracket champions, and photographic highlights from the grand capital road race.</p>
<div class="flex items-center gap-1 mt-space-xs text-outline font-label-sm text-label-sm"><span class="material-symbols-outlined text-[14px]">calendar_today</span><span>Sep 18, 2024 • 8 min read</span></div>
</div>
</div>
<div class="flex items-center justify-between pt-space-xs border-t border-surface-container">
<div class="flex items-center gap-space-xs flex-1 min-w-0">
<div class="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold flex-shrink-0">MM</div>
<div class="flex flex-col min-w-0"><span class="font-label-md text-label-md text-on-surface font-medium leading-none truncate">Makungo Muyembe</span><span class="font-label-sm text-label-sm text-outline truncate">Admin • 24,310 reads</span></div>
</div>
<div class="inline-flex items-center gap-1">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Edit"><span class="material-symbols-outlined text-[18px]">edit</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Preview"><span class="material-symbols-outlined text-[18px]">visibility</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Duplicate"><span class="material-symbols-outlined text-[18px]">content_copy</span></button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline" title="Archive"><span class="material-symbols-outlined text-[18px]">archive</span></button>
</div>
</div>
</div>
<!-- Mobile Card 4 -->
<div class="p-space-md flex flex-col gap-space-sm bg-surface-container-lowest">
<div class="flex items-center gap-space-sm">
<input class="w-4 h-4 rounded accent-primary-container flex-shrink-0" type="checkbox">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold whitespace-nowrap">Community Activities</span>
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning/15 text-warning font-label-sm text-label-sm font-bold ml-auto"><span class="material-symbols-outlined text-[14px]">pending</span>Draft</span>
</div>
<div class="flex gap-space-md">
<div class="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest"><img class="w-full h-full object-cover" src="/placeholder.jpg"></div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface line-clamp-2">Nutritional Fuel: Integrating Indigenous Zambian Grains into Athletic Diets</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Exploration of sorghum, millet, and village-grown legumes for optimal stamina replenishment and daily metabolic endurance.</p>
<div class="flex items-center gap-1 mt-space-xs text-outline font-label-sm text-label-sm"><span class="material-symbols-outlined text-[14px]">edit_calendar</span><span>Last updated 4 hrs ago • Draft v0.3</span></div>
</div>
</div>
<div class="flex items-center justify-between pt-space-xs border-t border-surface-container">
<div class="flex items-center gap-space-xs flex-1 min-w-0">
<div class="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold flex-shrink-0">ET</div>
<div class="flex flex-col min-w-0"><span class="font-label-md text-label-md text-on-surface font-medium leading-none truncate">Editorial Team</span><span class="font-label-sm text-label-sm text-outline truncate">Writer • Unpublished</span></div>
</div>
<div class="inline-flex items-center gap-1">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Edit"><span class="material-symbols-outlined text-[18px]">edit</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Preview"><span class="material-symbols-outlined text-[18px]">visibility</span></button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Duplicate"><span class="material-symbols-outlined text-[18px]">content_copy</span></button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline" title="Archive"><span class="material-symbols-outlined text-[18px]">archive</span></button>
</div>
</div>
</div>
</div>
<!-- Article Directory Table (desktop only) -->
<div class="hidden md:block overflow-x-auto rounded-xl bg-surface-container-lowest">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container font-label-md text-label-md uppercase tracking-wider text-outline border-none">
<th class="py-space-md px-space-md w-10">
<input class="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container" type="checkbox">
</th>
<th class="py-space-md px-space-sm font-semibold">Article &amp; Excerpt</th>
<th class="py-space-md px-space-sm font-semibold">Category</th>
<th class="py-space-md px-space-sm font-semibold">Author</th>
<th class="py-space-md px-space-sm font-semibold">Status</th>
<th class="py-space-md px-space-sm font-semibold">Readership</th>
<th class="py-space-md px-space-md text-right font-semibold">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container">
<!-- Row 1: Featured Upcoming Aerobics -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-space-md px-space-md align-top">
<input class="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox">
</td>
<td class="py-space-md px-space-sm max-w-md">
<div class="flex gap-space-md">
<div class="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img class="w-full h-full object-cover" data-alt="Energetic Zambian fitness community participating in a large outdoor aerobics festival in Lusaka under clear sunshine with instructors on stage in royal blue uniforms" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Copperbelt Aerobics Tour Announced for Q3</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe.</p>
<div class="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> Oct 12, 2024</span>
<span>•</span>
<span>4 min read</span>
</div>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                Aerobics Mania
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex items-center gap-space-xs">
<div class="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  MM
                </div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-medium leading-none">Makungo Muyembe</span>
<span class="font-label-sm text-label-sm text-outline mt-0.5">Admin</span>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container/15 text-primary-container font-label-sm text-label-sm font-bold">
<span class="material-symbols-outlined text-[14px]">schedule</span>
                Scheduled
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">--</span>
<span class="font-label-sm text-label-sm text-outline">Queued for 09:00</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right">
<div class="inline-flex items-center gap-space-xs">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span class="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span class="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
<!-- Row 2: Corporate Wellness Program -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-space-md px-space-md align-top">
<input class="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox">
</td>
<td class="py-space-md px-space-sm max-w-md">
<div class="flex gap-space-md">
<div class="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img class="w-full h-full object-cover" data-alt="Corporate office staff in Lusaka taking part in an ergonomic posture and lunchtime stretching clinic led by a professional Zambian fitness trainer" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Transforming Executive Health: Our Lusaka Corporate Series</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Reviewing outcomes from our 12-week comprehensive cardiovascular and ergonomics wellness module delivered to regional financial hubs.</p>
<div class="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> Sep 28, 2024</span>
<span>•</span>
<span>6 min read</span>
</div>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                Corporate Wellness
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex items-center gap-space-xs">
<div class="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  ET
                </div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-medium leading-none">Editorial Team</span>
<span class="font-label-sm text-label-sm text-outline mt-0.5">Contributor</span>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-bold">
<span class="material-symbols-outlined text-[14px]">check_circle</span>
                Published
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">12,480</span>
<span class="font-label-sm text-label-sm text-outline">94% completion</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right">
<div class="inline-flex items-center gap-space-xs">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span class="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span class="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
<!-- Row 3: Community Youth Marathon -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-space-md px-space-md align-top">
<input class="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox">
</td>
<td class="py-space-md px-space-sm max-w-md">
<div class="flex gap-space-md">
<div class="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img class="w-full h-full object-cover" data-alt="Marathon runners crossing the finish line at a Zambian national stadium, smiling athletes receiving medals with royal blue ribbons and branding banners" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Over 2,500 Runners Cross the 2024 Independence Marathon Line</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Full race breakdown, age-bracket champions, and photographic highlights from the grand capital road race.</p>
<div class="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> Sep 18, 2024</span>
<span>•</span>
<span>8 min read</span>
</div>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">
                Events &amp; Marathons
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex items-center gap-space-xs">
<div class="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  MM
                </div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-medium leading-none">Makungo Muyembe</span>
<span class="font-label-sm text-label-sm text-outline mt-0.5">Admin</span>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-bold">
<span class="material-symbols-outlined text-[14px]">check_circle</span>
                Published
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">24,310</span>
<span class="font-label-sm text-label-sm text-outline">1,204 shares</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right">
<div class="inline-flex items-center gap-space-xs">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span class="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span class="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
<!-- Row 4: Draft Article -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-space-md px-space-md align-top">
<input class="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox">
</td>
<td class="py-space-md px-space-sm max-w-md">
<div class="flex gap-space-md">
<div class="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img class="w-full h-full object-cover" data-alt="Nutritionist consulting with a fitness enthusiast in Lusaka, fresh Zambian produce and wholesome foods laid out cleanly on modern clinic counter" src="/placeholder.jpg">
</div>
<div class="flex flex-col min-w-0">
<span class="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Nutritional Fuel: Integrating Indigenous Zambian Grains into Athletic Diets</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Exploration of sorghum, millet, and village-grown legumes for optimal stamina replenishment and daily metabolic endurance.</p>
<div class="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">edit_calendar</span> Last updated 4 hrs ago</span>
<span>•</span>
<span>Draft v0.3</span>
</div>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                Community Activities
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex items-center gap-space-xs">
<div class="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  ET
                </div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-medium leading-none">Editorial Team</span>
<span class="font-label-sm text-label-sm text-outline mt-0.5">Writer</span>
</div>
</div>
</td>
<td class="py-space-md px-space-sm align-top">
<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning/15 text-warning font-label-sm text-label-sm font-bold">
<span class="material-symbols-outlined text-[14px]">pending</span>
                Draft
              </span>
</td>
<td class="py-space-md px-space-sm align-top">
<div class="flex flex-col">
<span class="font-label-md text-label-md text-outline font-semibold">--</span>
<span class="font-label-sm text-label-sm text-outline">Unpublished</span>
</div>
</td>
<td class="py-space-md px-space-md align-top text-right">
<div class="inline-flex items-center gap-space-xs">
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span class="material-symbols-outlined text-[18px]">edit</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span class="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button class="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span class="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button class="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span class="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Table Pagination Footer -->
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm px-space-sm pt-space-xs">
<span class="font-label-sm text-label-sm text-on-surface-variant">
        Showing <strong>1 to 4</strong> of <strong>17 articles</strong>
</span>
<div class="flex items-center gap-space-xs self-end sm:self-auto">
<button class="h-9 w-9 rounded-full flex items-center justify-center text-outline hover:bg-surface-container-high disabled:opacity-40 transition-colors" disabled>
<span class="material-symbols-outlined text-[20px]">chevron_left</span>
</button>
<button class="h-9 w-9 rounded-full flex items-center justify-center bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold shadow-sm">
          1
        </button>
<button class="h-9 w-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-high font-label-sm text-label-sm font-semibold transition-colors">
          2
        </button>
<button class="h-9 w-9 rounded-full flex items-center justify-center text-outline hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
</div>
<!-- Slide-Over Drawer: Quick Edit Article / Inspector Modal -->
<div class="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm z-50 transition-opacity duration-300 opacity-0 pointer-events-none" id="editorDrawerBackdrop"></div>
<aside class="fixed top-0 right-0 h-[1024px] w-full max-w-2xl bg-surface-container-low shadow-2xl z-50 transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-hidden" id="editorDrawer"
<!-- Drawer Header -->
<div class="h-20 px-space-lg flex items-center justify-between bg-surface-container border-b border-surface-container-highest">
<div class="flex items-center gap-space-sm">
<div class="w-10 h-10 rounded-full bg-primary-container/15 text-primary-container flex items-center justify-center">
<span class="material-symbols-outlined text-[22px]">post_add</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md font-semibold text-on-surface">Article Publishing Inspector</span>
<span class="font-label-sm text-label-sm text-outline">Editing defined publication meta &amp; content blocks</span>
</div>
</div>
<button aria-label="Close inspector" class="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<!-- Drawer Body (Scrollable) -->
<div class="flex-1 overflow-y-auto p-space-lg flex flex-col gap-space-lg">
<!-- Article Title Input Field -->
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Article Title</label>
<div class="relative">
<input class="w-full h-12 px-space-md rounded-xl bg-surface-container-highest font-title-sm text-title-sm text-on-surface font-semibold focus:outline-none focus:ring-2 focus:ring-primary-container transition-all" type="text" value="Copperbelt Aerobics Tour Announced for Q3">
</div>
<span class="font-label-sm text-label-sm text-outline">Slug: definedstylefitness.com/news/copperbelt-aerobics-tour-q3</span>
</div>
<!-- Category & Author Row -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Category Vertical</label>
<div class="relative">
<select class="w-full h-11 px-space-md rounded-xl bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none appearance-none cursor-pointer">
<option selected>Aerobics Mania</option>
<option>Organization Updates</option>
<option>Events &amp; Marathons</option>
<option>Community Activities</option>
<option>Corporate Wellness</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Assigned Author</label>
<div class="relative">
<select class="w-full h-11 px-space-md rounded-xl bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none appearance-none cursor-pointer">
<option selected>Makungo Muyembe (Super Admin)</option>
<option>Editorial Team</option>
<option>Regional Field Staff</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">person</span>
</div>
</div>
</div>
<!-- Featured Image Uploader Card -->
<div class="flex flex-col gap-space-xs">
<label class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Featured Media Banner</label>
<div class="relative group rounded-xl overflow-hidden bg-surface-container-highest shadow-sm">
<div class="h-44 w-full relative">
<img class="w-full h-full object-cover" data-alt="High energy Zambian outdoor mass aerobics workout at sunset in Kitwe stadium with upbeat instructors in Defined Style athletic wear demonstrating moves to a synchronized crowd" src="/placeholder.jpg">
<div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-space-sm backdrop-blur-[2px]">
<button class="px-space-md py-2 rounded-full bg-white text-on-surface font-label-sm text-label-sm font-semibold flex items-center gap-1 shadow-md">
<span class="material-symbols-outlined text-[16px]">upload_file</span>
                Replace Asset
              </button>
<button class="p-2 rounded-full bg-error text-on-error hover:bg-error-container hover:text-on-error-container transition-colors shadow-md">
<span class="material-symbols-outlined text-[16px]">delete</span>
</button>
</div>
</div>
<div class="p-space-sm flex items-center justify-between bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
<span class="truncate max-w-[280px]">copperbelt_tour_hero_banner_master.jpg</span>
<span class="text-outline">1920x1080 • 1.2 MB</span>
</div>
</div>
</div>
<!-- Rich Text Excerpt & Editorial Lead -->
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between">
<label class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Article Excerpt</label>
<span class="font-label-sm text-label-sm text-outline">154 / 220 chars</span>
</div>
<textarea class="w-full p-space-md rounded-xl bg-surface-container-highest font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container transition-all resize-none leading-relaxed" rows="3">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe, uniting thousands in communal cardiovascular vitality.</textarea>
</div>
<!-- SEO Meta Description Preview Card -->
<div class="p-space-md rounded-xl bg-surface-container flex flex-col gap-space-xs">
<div class="flex items-center justify-between">
<span class="font-label-md text-label-md font-semibold text-on-surface flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-primary">search</span>
            Google Search Preview
          </span>
<span class="text-success font-label-sm text-label-sm font-semibold">SEO Optimal</span>
</div>
<div class="flex flex-col gap-0.5 mt-1">
<span class="font-label-sm text-label-sm text-primary-container">definedstylefitness.com › news › copperbelt-aerobics-tour-q3</span>
<span class="font-title-sm text-title-sm text-primary font-medium hover:underline cursor-pointer line-clamp-1">Copperbelt Aerobics Tour Announced for Q3 - Defined Style Fitness</span>
<p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe...</p>
</div>
</div>
<!-- Publishing Schedule & Status Controls -->
<div class="flex flex-col gap-space-sm p-space-md rounded-xl bg-surface-container">
<label class="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Publishing Status &amp; Timeline</label>
<div class="grid grid-cols-3 gap-space-xs bg-surface-container-highest p-1 rounded-full">
<button class="py-2 text-center rounded-full font-label-md text-label-md font-semibold text-on-surface-variant hover:text-on-surface transition-all" type="button">Draft</button>
<button class="py-2 text-center rounded-full font-label-md text-label-md font-semibold bg-primary-container text-on-primary shadow-sm transition-all" type="button">Scheduled</button>
<button class="py-2 text-center rounded-full font-label-md text-label-md font-semibold text-on-surface-variant hover:text-on-surface transition-all" type="button">Published</button>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mt-space-xs">
<div class="flex flex-col gap-1">
<span class="font-label-sm text-label-sm text-outline">Target Date</span>
<div class="relative">
<input class="w-full h-10 px-space-md rounded-lg bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none" type="date" value="2024-10-12">
</div>
</div>
<div class="flex flex-col gap-1">
<span class="font-label-sm text-label-sm text-outline">Target Time (CAT)</span>
<div class="relative">
<input class="w-full h-10 px-space-md rounded-lg bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none" type="time" value="09:00">
</div>
</div>
</div>
</div>
</div>
<!-- Drawer Footer Actions -->
<div class="h-20 px-space-lg flex items-center justify-between bg-surface-container border-t border-surface-container-highest">
<button class="px-space-md py-2.5 rounded-full text-on-surface hover:bg-surface-container-highest font-label-lg text-label-lg transition-colors">
        Discard
      </button>
<div class="flex items-center gap-space-sm">
<button class="px-space-md py-2.5 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-variant font-label-lg text-label-lg font-medium transition-colors">
          Preview on Live Site
        </button>
<button class="px-space-lg py-2.5 rounded-full bg-primary-container text-on-primary hover:brightness-105 active:scale-95 font-label-lg text-label-lg font-medium shadow-md transition-all flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[18px]">save</span>
<span>Save Changes</span>
</button>
</div>
</div>
</aside>
<!-- Interactive Script for Drawer & Dropdown states -->

</div>`

export default function NewsMediaPage() {
  return (
    <div
      className="flex flex-col w-full pb-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
