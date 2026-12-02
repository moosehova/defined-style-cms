export const dynamic = 'force-dynamic'

export default function NewsMediaPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full gap-space-lg">
{/* Top Navigation & Action Deck */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<nav className="flex items-center gap-space-xs font-label-sm text-label-sm text-outline">
<span className="hover:text-primary cursor-pointer transition-colors">CMS Portal</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-surface font-semibold">News &amp; Media</span>
</nav>
<div className="flex items-center gap-space-sm">
<h1 className="font-headline-md text-headline-md text-on-surface tracking-tight font-semibold">Editorial &amp; Publications</h1>
<span className="inline-flex items-center gap-space-xs px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm shadow-sm">
<span className="w-2 h-2 rounded-full bg-success"></span>
          Supabase Connected
        </span>
</div>
</div>
<div className="flex items-center gap-space-sm flex-wrap">
<div className="relative">
<button className="flex items-center gap-space-xs px-space-md h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors font-label-lg text-label-lg" id="bulkActionsBtn">
<span className="material-symbols-outlined text-[18px]">select_check_box</span>
<span>Bulk Actions</span>
<span className="material-symbols-outlined text-[18px]">expand_more</span>
</button>
</div>
<button className="flex items-center gap-space-xs px-space-md h-10 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-variant transition-colors font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[18px]">category</span>
<span>Categories (6)</span>
</button>
<button className="flex items-center gap-space-xs px-space-lg h-10 rounded-full bg-primary-container text-on-primary shadow-md hover:shadow-lg hover:brightness-105 active:scale-[0.99] transition-all font-label-lg text-label-lg font-medium">
<span className="material-symbols-outlined text-[20px]">add</span>
<span>Create New Article</span>
</button>
</div>
</div>
{/* Editorial Performance Metrics Band */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary-container/10 blur-xl pointer-events-none"></div>
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Articles Status</span>
<div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined text-[18px]">library_books</span>
</div>
</div>
<div className="flex items-baseline gap-space-sm mt-space-md">
<span className="font-display-sm text-display-sm font-semibold text-on-surface">17</span>
<span className="font-label-sm text-label-sm text-outline">Total records</span>
</div>
<div className="flex items-center gap-space-xs mt-space-sm pt-space-sm border-t border-transparent bg-surface-container-highest/40 p-2 rounded-lg font-label-sm text-label-sm text-on-surface-variant">
<span className="text-success font-semibold">14 Live</span>
<span className="text-outline">/</span>
<span className="text-warning font-semibold">2 Drafts</span>
<span className="text-outline">/</span>
<span className="text-primary font-semibold">1 Queued</span>
</div>
</div>
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Top Vertical</span>
<div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
<span className="material-symbols-outlined text-[18px]">local_fire_department</span>
</div>
</div>
<div className="mt-space-md">
<div className="flex items-center gap-space-xs">
<span className="font-title-lg text-title-lg font-bold text-on-surface">Aerobics Mania</span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Generates 62% of website direct traffic</p>
</div>
<div className="w-full bg-surface-container-highest h-2 rounded-full mt-space-md overflow-hidden">
<div className="bg-primary-container h-full rounded-full" style="width: 62%;"></div>
</div>
</div>
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Monthly Readership</span>
<div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span className="material-symbols-outlined text-[18px]">trending_up</span>
</div>
</div>
<div className="flex items-baseline gap-space-sm mt-space-md">
<span className="font-display-sm text-display-sm font-semibold text-on-surface">48.2k</span>
<span className="inline-flex items-center text-success font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-[16px]">arrow_upward</span>
          +18.4%
        </span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant mt-space-sm">Unique readers across Zambia &amp; SADC</p>
</div>
<div className="p-space-lg rounded-xl bg-primary-container text-on-primary shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md uppercase tracking-wider text-on-primary-container font-semibold">Fast Publish</span>
<span className="material-symbols-outlined text-[20px] text-on-primary-container">speed</span>
</div>
<div className="mt-space-sm">
<span className="font-title-md text-title-md font-semibold text-on-primary block">Weekend Flash Recap</span>
<p className="font-body-sm text-body-sm text-on-primary-container mt-1 line-clamp-2">Drop photo bundles from Lusaka fitness parks directly into the community stream.</p>
</div>
<button className="mt-space-md inline-flex items-center justify-between px-space-md py-2 rounded-full bg-white text-primary font-label-md text-label-md font-semibold hover:bg-surface-container-high transition-colors">
<span>Instant Draft</span>
<span className="material-symbols-outlined text-[16px]">bolt</span>
</button>
</div>
</div>
{/* Primary Content Grid: Tabs + Table Layout */}
<div className="flex flex-col bg-surface-container-low rounded-2xl shadow-sm p-space-md gap-space-md">
{/* Tabbed Navigation Bar */}
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-space-sm border-b border-surface-container-highest">
<div className="flex items-center gap-space-xs overflow-x-auto">
<button className="px-space-md py-2 rounded-full bg-surface-container-highest text-on-surface font-label-md text-label-md font-semibold whitespace-nowrap shadow-sm">
          All Articles (17)
        </button>
<button className="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Published (14)
        </button>
<button className="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Drafts (2)
        </button>
<button className="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Scheduled (1)
        </button>
<button className="px-space-md py-2 rounded-full text-on-surface-variant hover:bg-surface-container font-label-md text-label-md font-medium whitespace-nowrap transition-colors">
          Archived
        </button>
</div>
<div className="flex items-center gap-space-sm text-outline font-label-sm text-label-sm">
<span>Last synced: <strong>2 mins ago</strong></span>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors" title="Sync now">
<span className="material-symbols-outlined text-[18px]">sync</span>
</button>
</div>
</div>
{/* Advanced Filter Controls */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-space-sm items-center">
<div className="md:col-span-5 relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
<input className="w-full h-11 pl-10 pr-space-md rounded-xl bg-surface-container font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition-all" placeholder="Search by article headline, tag, or excerpt..." type="text" />
</div>
<div className="md:col-span-4 relative">
<select className="w-full h-11 px-space-md rounded-xl bg-surface-container font-body-sm text-body-sm text-on-surface border-none outline-none appearance-none cursor-pointer">
<option value>All Categories (6 Active)</option>
<option value="aerobics-mania">Aerobics Mania</option>
<option value="org-updates">Organization Updates</option>
<option value="events-marathons">Events &amp; Marathons</option>
<option value="community">Community Activities</option>
<option value="corp-wellness">Corporate Wellness</option>
<option value="announcements">Announcements</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">expand_more</span>
</div>
<div className="md:col-span-3 relative">
<select className="w-full h-11 px-space-md rounded-xl bg-surface-container font-body-sm text-body-sm text-on-surface border-none outline-none appearance-none cursor-pointer">
<option value>All Authors</option>
<option value="makungo">Makungo Muyembe</option>
<option value="editorial">Editorial Team</option>
<option value="guest">Guest Columnist</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">person</span>
</div>
</div>
{/* Article Directory Table */}
<div className="overflow-x-auto rounded-xl bg-surface-container-lowest">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container font-label-md text-label-md uppercase tracking-wider text-outline border-none">
<th className="py-space-md px-space-md w-10">
<input className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container" type="checkbox" />
</th>
<th className="py-space-md px-space-sm font-semibold">Article &amp; Excerpt</th>
<th className="py-space-md px-space-sm font-semibold">Category</th>
<th className="py-space-md px-space-sm font-semibold">Author</th>
<th className="py-space-md px-space-sm font-semibold">Status</th>
<th className="py-space-md px-space-sm font-semibold">Readership</th>
<th className="py-space-md px-space-md text-right font-semibold">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-surface-container">
{/* Row 1: Featured Upcoming Aerobics */}
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-md px-space-md align-top">
<input className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox" />
</td>
<td className="py-space-md px-space-sm max-w-md">
<div className="flex gap-space-md">
<div className="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img className="w-full h-full object-cover" data-alt="Energetic Zambian fitness community participating in a large outdoor aerobics festival in Lusaka under clear sunshine with instructors on stage in royal blue uniforms" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIphsJMbqFnkrB-gybIpKuE2x7gWTo3gDfcFPMZsOX-jaoXlcszrC4n2YbPBzKnWr5DYzYe3KpcvPutC4C6lwjhKZFvEKmii7Db00jVAPwVlqUM3q3WReWfWMxc0gleWJzIE2HbU7DCChUiE_LWG7XlVT1zJeJi_HFQvVHNrtAx_mkMyWxVvY0OOM0MOu8-D-Xqn0gHeLBIXrWYjgkP7BeY4seFy091TGaf-VrK64" />
</div>
<div className="flex flex-col min-w-0">
<span className="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Copperbelt Aerobics Tour Announced for Q3</span>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe.</p>
<div className="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Oct 12, 2024</span>
<span>•</span>
<span>4 min read</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                Aerobics Mania
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  MM
                </div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium leading-none">Makungo Muyembe</span>
<span className="font-label-sm text-label-sm text-outline mt-0.5">Admin</span>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container/15 text-primary-container font-label-sm text-label-sm font-bold">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                Scheduled
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">--</span>
<span className="font-label-sm text-label-sm text-outline">Queued for 09:00</span>
</div>
</td>
<td className="py-space-md px-space-md align-top text-right">
<div className="inline-flex items-center gap-space-xs">
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span className="material-symbols-outlined text-[18px]">edit</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span className="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button className="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span className="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
{/* Row 2: Corporate Wellness Program */}
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-md px-space-md align-top">
<input className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox" />
</td>
<td className="py-space-md px-space-sm max-w-md">
<div className="flex gap-space-md">
<div className="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img className="w-full h-full object-cover" data-alt="Corporate office staff in Lusaka taking part in an ergonomic posture and lunchtime stretching clinic led by a professional Zambian fitness trainer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0sWTXj1oSrusKqjQ6SMiSvVDXDiy0Mrsu_1X5O1TBAETK1RjwQGNCNeivgYhO-vGNZ30bMxD4ECmFR7IgdsYRHHgdnAogOfVztWfzRAOu0-MUPOpPXcMpl11vikHAwW3SF3odHEtTMeRw5cNTFLnvY2Dz4hWBccksHqQAogFhio-VJpfu56oz1fIY_o6i7FMeRd_yp0l2r88aHZ0G2AfGKjyuG1OmWlolBjLbaZY" />
</div>
<div className="flex flex-col min-w-0">
<span className="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Transforming Executive Health: Our Lusaka Corporate Series</span>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Reviewing outcomes from our 12-week comprehensive cardiovascular and ergonomics wellness module delivered to regional financial hubs.</p>
<div className="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Sep 28, 2024</span>
<span>•</span>
<span>6 min read</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                Corporate Wellness
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  ET
                </div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium leading-none">Editorial Team</span>
<span className="font-label-sm text-label-sm text-outline mt-0.5">Contributor</span>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-bold">
<span className="material-symbols-outlined text-[14px]">check_circle</span>
                Published
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">12,480</span>
<span className="font-label-sm text-label-sm text-outline">94% completion</span>
</div>
</td>
<td className="py-space-md px-space-md align-top text-right">
<div className="inline-flex items-center gap-space-xs">
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span className="material-symbols-outlined text-[18px]">edit</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span className="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button className="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span className="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
{/* Row 3: Community Youth Marathon */}
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-md px-space-md align-top">
<input className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox" />
</td>
<td className="py-space-md px-space-sm max-w-md">
<div className="flex gap-space-md">
<div className="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img className="w-full h-full object-cover" data-alt="Marathon runners crossing the finish line at a Zambian national stadium, smiling athletes receiving medals with royal blue ribbons and branding banners" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrdhtRD14PB8mAmQkrNJS3s74YjXAvyS_VQ8dCDq4Xvd8x9RvIB7Xje03k6lSqG5p_HdnHfsfHImYiOrU-paA59_BTMpkfYpjhVe_6imVVCc27Ir0Ngw9HVIiKjMFiysmgmOzS7lNIgKEO11iSyd9jyWjmZH3UVunhMozqW_sMswS6MQ5qq3eA9uAYUfXYEWdCGvwQ8bxLVEUeqsxrqDp6woBcPaPzIR3FSK5dUCw" />
</div>
<div className="flex flex-col min-w-0">
<span className="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Over 2,500 Runners Cross the 2024 Independence Marathon Line</span>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Full race breakdown, age-bracket champions, and photographic highlights from the grand capital road race.</p>
<div className="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Sep 18, 2024</span>
<span>•</span>
<span>8 min read</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">
                Events &amp; Marathons
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  MM
                </div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium leading-none">Makungo Muyembe</span>
<span className="font-label-sm text-label-sm text-outline mt-0.5">Admin</span>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/15 text-success font-label-sm text-label-sm font-bold">
<span className="material-symbols-outlined text-[14px]">check_circle</span>
                Published
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">24,310</span>
<span className="font-label-sm text-label-sm text-outline">1,204 shares</span>
</div>
</td>
<td className="py-space-md px-space-md align-top text-right">
<div className="inline-flex items-center gap-space-xs">
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span className="material-symbols-outlined text-[18px]">edit</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span className="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button className="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span className="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
{/* Row 4: Draft Article */}
<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-md px-space-md align-top">
<input className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer accent-primary-container mt-1" type="checkbox" />
</td>
<td className="py-space-md px-space-sm max-w-md">
<div className="flex gap-space-md">
<div className="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img className="w-full h-full object-cover" data-alt="Nutritionist consulting with a fitness enthusiast in Lusaka, fresh Zambian produce and wholesome foods laid out cleanly on modern clinic counter" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwl6NZrNSoAJ0Wi2uVXrPjfrXxNxsIvCm0CYP-2o6GImG2wD_aWAqZ6hxMr-kxfHRev6N3bM3qZGZkC_OG_Kdd7hONWDGiMl4OkffK7OQBnis04iDE6a55AWrk_ihVgi2fzhXBRS6N5yrRPyC59ARvJvmB8npUuQvQYs65-aQblcVhI5wss-MtqIbAd30FqRqqhC0TOr5-6ssu1U5lUOpvNn9we46PyPCMOStf9Xg" />
</div>
<div className="flex flex-col min-w-0">
<span className="font-title-sm text-title-sm font-semibold text-on-surface hover:text-primary cursor-pointer line-clamp-1">Nutritional Fuel: Integrating Indigenous Zambian Grains into Athletic Diets</span>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">Exploration of sorghum, millet, and village-grown legumes for optimal stamina replenishment and daily metabolic endurance.</p>
<div className="flex items-center gap-space-sm mt-space-xs text-outline font-label-sm text-label-sm">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">edit_calendar</span> Last updated 4 hrs ago</span>
<span>•</span>
<span>Draft v0.3</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                Community Activities
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">
                  ET
                </div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium leading-none">Editorial Team</span>
<span className="font-label-sm text-label-sm text-outline mt-0.5">Writer</span>
</div>
</div>
</td>
<td className="py-space-md px-space-sm align-top">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning/15 text-warning font-label-sm text-label-sm font-bold">
<span className="material-symbols-outlined text-[14px]">pending</span>
                Draft
              </span>
</td>
<td className="py-space-md px-space-sm align-top">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-outline font-semibold">--</span>
<span className="font-label-sm text-label-sm text-outline">Unpublished</span>
</div>
</td>
<td className="py-space-md px-space-md align-top text-right">
<div className="inline-flex items-center gap-space-xs">
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors" title="Edit Article">
<span className="material-symbols-outlined text-[18px]">edit</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Preview Article">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
<button className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Duplicate">
<span className="material-symbols-outlined text-[18px]">content_copy</span>
</button>
<button className="p-1.5 rounded-full hover:bg-error-container text-outline hover:text-error transition-colors" title="Archive / Delete">
<span className="material-symbols-outlined text-[18px]">archive</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
{/* Table Pagination Footer */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm px-space-sm pt-space-xs">
<span className="font-label-sm text-label-sm text-on-surface-variant">
        Showing <strong>1 to 4</strong> of <strong>17 articles</strong>
</span>
<div className="flex items-center gap-space-xs self-end sm:self-auto">
<button className="h-9 w-9 rounded-full flex items-center justify-center text-outline hover:bg-surface-container-high disabled:opacity-40 transition-colors" disabled>
<span className="material-symbols-outlined text-[20px]">chevron_left</span>
</button>
<button className="h-9 w-9 rounded-full flex items-center justify-center bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold shadow-sm">
          1
        </button>
<button className="h-9 w-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-high font-label-sm text-label-sm font-semibold transition-colors">
          2
        </button>
<button className="h-9 w-9 rounded-full flex items-center justify-center text-outline hover:bg-surface-container-high transition-colors">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
</div>
{/* Slide-Over Drawer: Quick Edit Article / Inspector Modal */}
<div className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm z-50 transition-opacity duration-300 opacity-0 pointer-events-none" id="editorDrawerBackdrop"></div>
<aside className="fixed top-0 right-0 h-[1024px] w-full max-w-2xl bg-surface-container-low shadow-2xl z-50 transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-hidden" id="editorDrawer">
{/* Drawer Header */}
<div className="h-20 px-space-lg flex items-center justify-between bg-surface-container border-b border-surface-container-highest">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-primary-container/15 text-primary-container flex items-center justify-center">
<span className="material-symbols-outlined text-[22px]">post_add</span>
</div>
<div className="flex flex-col">
<span className="font-title-md text-title-md font-semibold text-on-surface">Article Publishing Inspector</span>
<span className="font-label-sm text-label-sm text-outline">Editing defined publication meta &amp; content blocks</span>
</div>
</div>
<button aria-label="Close inspector" className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-highest transition-colors">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
{/* Drawer Body (Scrollable) */}
<div className="flex-1 overflow-y-auto p-space-lg flex flex-col gap-space-lg">
{/* Article Title Input Field */}
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Article Title</label>
<div className="relative">
<input className="w-full h-12 px-space-md rounded-xl bg-surface-container-highest font-title-sm text-title-sm text-on-surface font-semibold focus:outline-none focus:ring-2 focus:ring-primary-container transition-all" type="text" value="Copperbelt Aerobics Tour Announced for Q3" />
</div>
<span className="font-label-sm text-label-sm text-outline">Slug: definedstylefitness.com/news/copperbelt-aerobics-tour-q3</span>
</div>
{/* Category & Author Row */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Category Vertical</label>
<div className="relative">
<select className="w-full h-11 px-space-md rounded-xl bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none appearance-none cursor-pointer">
<option selected>Aerobics Mania</option>
<option>Organization Updates</option>
<option>Events &amp; Marathons</option>
<option>Community Activities</option>
<option>Corporate Wellness</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">expand_more</span>
</div>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Assigned Author</label>
<div className="relative">
<select className="w-full h-11 px-space-md rounded-xl bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none appearance-none cursor-pointer">
<option selected>Makungo Muyembe (Super Admin)</option>
<option>Editorial Team</option>
<option>Regional Field Staff</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">person</span>
</div>
</div>
</div>
{/* Featured Image Uploader Card */}
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Featured Media Banner</label>
<div className="relative group rounded-xl overflow-hidden bg-surface-container-highest shadow-sm">
<div className="h-44 w-full relative">
<img className="w-full h-full object-cover" data-alt="High energy Zambian outdoor mass aerobics workout at sunset in Kitwe stadium with upbeat instructors in Defined Style athletic wear demonstrating moves to a synchronized crowd" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDodjo1EW7N0IWNqwD_aogFRdgo0CgI-aF4ikeXLwpwO7O-LDjeymajWCP93T0j9rITnsm5Xeh-VcED1RDp4snYspPKaNpFBNMRU9U1g_tK8ZUIpJbIjPnTWoTPSLIQNBRTPJouvGLsdi6qB-b2Wc6GgagNlcyMFs6_hXQrYGHD5vOeYKSz3zNbmTz_ukhC52Fg5S8dOcphAYUFBE7LGKS-bXHOgDr2YrmMzoyxnXk" />
<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-space-sm backdrop-blur-[2px]">
<button className="px-space-md py-2 rounded-full bg-white text-on-surface font-label-sm text-label-sm font-semibold flex items-center gap-1 shadow-md">
<span className="material-symbols-outlined text-[16px]">upload_file</span>
                Replace Asset
              </button>
<button className="p-2 rounded-full bg-error text-on-error hover:bg-error-container hover:text-on-error-container transition-colors shadow-md">
<span className="material-symbols-outlined text-[16px]">delete</span>
</button>
</div>
</div>
<div className="p-space-sm flex items-center justify-between bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
<span className="truncate max-w-[280px]">copperbelt_tour_hero_banner_master.jpg</span>
<span className="text-outline">1920x1080 • 1.2 MB</span>
</div>
</div>
</div>
{/* Rich Text Excerpt & Editorial Lead */}
<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Article Excerpt</label>
<span className="font-label-sm text-label-sm text-outline">154 / 220 chars</span>
</div>
<textarea className="w-full p-space-md rounded-xl bg-surface-container-highest font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container transition-all resize-none leading-relaxed" rows="3">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe, uniting thousands in communal cardiovascular vitality.</textarea>
</div>
{/* SEO Meta Description Preview Card */}
<div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-semibold text-on-surface flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-primary">search</span>
            Google Search Preview
          </span>
<span className="text-success font-label-sm text-label-sm font-semibold">SEO Optimal</span>
</div>
<div className="flex flex-col gap-0.5 mt-1">
<span className="font-label-sm text-label-sm text-primary-container">definedstylefitness.com › news › copperbelt-aerobics-tour-q3</span>
<span className="font-title-sm text-title-sm text-primary font-medium hover:underline cursor-pointer line-clamp-1">Copperbelt Aerobics Tour Announced for Q3 - Defined Style Fitness</span>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Defined Style Zambia extends nationwide reach with full-day high-intensity fitness sessions slated across Ndola and Kitwe...</p>
</div>
</div>
{/* Publishing Schedule & Status Controls */}
<div className="flex flex-col gap-space-sm p-space-md rounded-xl bg-surface-container">
<label className="font-label-md text-label-md uppercase tracking-wider text-outline font-semibold">Publishing Status &amp; Timeline</label>
<div className="grid grid-cols-3 gap-space-xs bg-surface-container-highest p-1 rounded-full">
<button className="py-2 text-center rounded-full font-label-md text-label-md font-semibold text-on-surface-variant hover:text-on-surface transition-all" type="button">Draft</button>
<button className="py-2 text-center rounded-full font-label-md text-label-md font-semibold bg-primary-container text-on-primary shadow-sm transition-all" type="button">Scheduled</button>
<button className="py-2 text-center rounded-full font-label-md text-label-md font-semibold text-on-surface-variant hover:text-on-surface transition-all" type="button">Published</button>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mt-space-xs">
<div className="flex flex-col gap-1">
<span className="font-label-sm text-label-sm text-outline">Target Date</span>
<div className="relative">
<input className="w-full h-10 px-space-md rounded-lg bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none" type="date" value="2024-10-12" />
</div>
</div>
<div className="flex flex-col gap-1">
<span className="font-label-sm text-label-sm text-outline">Target Time (CAT)</span>
<div className="relative">
<input className="w-full h-10 px-space-md rounded-lg bg-surface-container-highest font-body-sm text-body-sm text-on-surface outline-none" type="time" value="09:00" />
</div>
</div>
</div>
</div>
</div>
{/* Drawer Footer Actions */}
<div className="h-20 px-space-lg flex items-center justify-between bg-surface-container border-t border-surface-container-highest">
<button className="px-space-md py-2.5 rounded-full text-on-surface hover:bg-surface-container-highest font-label-lg text-label-lg transition-colors">
        Discard
      </button>
<div className="flex items-center gap-space-sm">
<button className="px-space-md py-2.5 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-variant font-label-lg text-label-lg font-medium transition-colors">
          Preview on Live Site
        </button>
<button className="px-space-lg py-2.5 rounded-full bg-primary-container text-on-primary hover:brightness-105 active:scale-95 font-label-lg text-label-lg font-medium shadow-md transition-all flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>Save Changes</span>
</button>
</div>
</div>
</aside>
{/* Interactive Script for Drawer & Dropdown states */}
<script>
    function toggleDrawer(open) {
      const drawer = document.getElementById('editorDrawer');
      const backdrop = document.getElementById('editorDrawerBackdrop');
      if (open) {
        drawer.classList.remove('translate-x-full');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
        backdrop.classList.add('opacity-100');
      } else {
        drawer.classList.add('translate-x-full');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
        backdrop.classList.remove('opacity-100');
      }
    }

    function handleSave() {
      const saveBtn = event.currentTarget;
      const originalHTML = saveBtn.innerHTML;
      saveBtn.innerHTML = '<span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span><span>Saving...</span>';
      setTimeout(() => {
        saveBtn.innerHTML = '<span className="material-symbols-outlined text-[18px]">done</span><span>Updated!</span>';
        setTimeout(() => {
          saveBtn.innerHTML = originalHTML;
          toggleDrawer(false);
        }, 800);
      }, 1000);
    }
  </script>
</div>
    </div>
  )
}
