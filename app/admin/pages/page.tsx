export const dynamic = 'force-dynamic'

export default function WebsitePagesPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Top Command Ribbon */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-xl">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs text-outline mb-space-xs">
<span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">CMS Portal</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold text-primary">Website Pages</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Website Page Manager</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-space-xs">
        Manage published pages, configure section visibility, reorder dynamic content blocks, and preview draft edits before publishing live to the public portal.
      </p>
</div>
{/* Global Actions */}
<div className="flex items-center gap-space-sm self-start md:self-auto shrink-0">
<button className="flex items-center gap-space-xs px-space-lg h-10 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-container-high transition-colors font-label-lg text-label-lg shadow-sm">
<span className="material-symbols-outlined text-[18px]">visibility</span>
<span>Preview Full Website</span>
</button>
<button className="flex items-center gap-space-xs px-space-lg h-10 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-lg text-label-lg shadow-md">
<span className="material-symbols-outlined text-[18px]">cloud_upload</span>
<span>Publish All Pending Changes</span>
</button>
</div>
</div>
{/* Key Metrics / Status Overview Bento */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between shadow-sm">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Total Core Pages</span>
<span className="font-headline-md text-headline-md text-on-surface font-bold mt-space-xs">9 / 9</span>
<span className="font-label-sm text-label-sm text-success flex items-center gap-space-xs mt-space-xs">
<span className="w-2 h-2 rounded-full bg-success"></span> All Live in Production
        </span>
</div>
<div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
<span className="material-symbols-outlined text-[24px]">web</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between shadow-sm">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Configured Sections</span>
<span className="font-headline-md text-headline-md text-on-surface font-bold mt-space-xs">49 Blocks</span>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-space-xs">Across all public routes</span>
</div>
<div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-fixed">
<span className="material-symbols-outlined text-[24px]">view_quilt</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between shadow-sm">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Pending Draft Edits</span>
<span className="font-headline-md text-headline-md text-warning font-bold mt-space-xs">2 Staged</span>
<span className="font-label-sm text-label-sm text-outline mt-space-xs">Awaiting publish review</span>
</div>
<div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-warning">
<span className="material-symbols-outlined text-[24px]">pending_actions</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between shadow-sm">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Latest Deployment</span>
<span className="font-title-lg text-title-lg text-on-surface font-semibold mt-space-xs">Today, 10:15</span>
<span className="font-label-sm text-label-sm text-outline mt-space-xs">by Makungo Muyembe</span>
</div>
<div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[24px]">check_circle</span>
</div>
</div>
</div>
{/* Main Layout Split: Pages Master Table & Interactive Section Inspector */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-space-xl items-start">
{/* Left Column: All 9 Public Pages Directory (xl:col-span-7) */}
<div className="xl:col-span-7 flex flex-col gap-space-md">
<div className="flex items-center justify-between bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold">Public Page Architecture</span>
<span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">9 Published</span>
</div>
<div className="flex items-center gap-space-xs">
<div className="flex items-center px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface-variant gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-outline">search</span>
<input className="bg-transparent border-none outline-none font-body-sm text-body-sm text-on-surface placeholder:text-outline w-28" id="pageSearchInput" onkeyup="filterPages()" placeholder="Filter routes..." type="text" />
</div>
</div>
</div>
{/* Page List Cards */}
<div className="flex flex-col gap-space-sm" id="pagesListContainer">
{/* Page 1: Home (Selected / Active inspection) */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm ring-2 ring-primary flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="home">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">cottage</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Home</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/</span>
<span className="px-space-xs py-0.5 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold">Inspecting</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 7 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated Today 10:15</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant" title="Page Options">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 2: About Us */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="about">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">info</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">About Us</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/about</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 5 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated Yesterday</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 3: Our Programmes */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="programmes">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">sports_gymnastics</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Our Programmes</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/programmes</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 6 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated 3 days ago</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 4: Corporate Wellness */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="corporate">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">corporate_fare</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Corporate Wellness</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/corporate</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 5 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated 4 days ago</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 5: Events & Marathons */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="events">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">directions_run</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Events &amp; Marathons</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/events</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 4 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated May 12</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 6: Aerobics Mania */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="aerobics-mania">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">fitness_center</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Aerobics Mania</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/aerobics-mania</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 6 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated May 09</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 7: Partners & Sponsors */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="partners">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">handshake</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Partners &amp; Sponsors</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/partners</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 5 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated Apr 28</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 8: News & Media */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="news">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">newspaper</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">News &amp; Media</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/news</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 5 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated Yesterday</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
{/* Page 9: Contact Us */}
<div className="page-row cursor-pointer transition-all bg-surface-container-lowest hover:bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md" data-page-key="contact">
<div className="flex items-start sm:items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">mail</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface font-semibold truncate">Contact Us</span>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container-highest text-outline font-mono">/contact</span>
</div>
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm mt-0.5">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[15px]">layers</span> 6 Sections Active</span>
<span className="text-outline">•</span>
<span className="text-outline">Updated Apr 14</span>
</div>
</div>
</div>
<div className="flex items-center justify-between sm:justify-end gap-space-md shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
<button className="p-space-xs rounded-full hover:bg-surface-container-high text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
{/* Right Column: Interactive Section Breakdown Drawer / Inspector (xl:col-span-5) */}
<div className="xl:col-span-5 flex flex-col gap-space-md">
{/* Inspector Header Card */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[24px]">tune</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold" id="inspectedPageTitle">Home Page (/) Sections</h2>
<span className="font-label-sm text-label-sm text-on-surface-variant">Drag to reorder hierarchy • Toggle section visibility</span>
</div>
</div>
<div className="flex items-center gap-1">
<button className="p-space-xs rounded-lg text-primary hover:bg-primary-fixed transition-colors" title="Preview this route">
<span className="material-symbols-outlined text-[20px]">open_in_new</span>
</button>
</div>
</div>
{/* Section Drag Notice */}
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
<span className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[18px]">drag_indicator</span>
<span>7 of 7 Modular blocks active</span>
</span>
<span className="font-label-sm text-label-sm text-outline font-mono">Live Sync ON</span>
</div>
</div>
{/* Draggable Modular Section Stack */}
<div className="flex flex-col gap-space-sm" id="sectionCardsContainer">
{/* Section 1: Hero Header & Banner */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">1</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Hero Header &amp; Banner</h3>
<span className="font-label-sm text-label-sm text-outline">Dynamic carousel, Primary Call-To-Action</span>
</div>
</div>
{/* Toggle Visibility */}
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Hero Header &amp; Banner&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
{/* Section Preview Image & Specs */}
<div className="relative w-full h-24 rounded-lg overflow-hidden bg-surface-container-high mt-1">
<img className="w-full h-full object-cover" data-alt="Vibrant high-energy aerobics studio session in Lusaka Zambia, dynamic lighting with athletes in athletic fitness gear moving in unison, bright uplifting aesthetic defined style fitness" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXVtW8_LEdiIT2whPIXF1Np2JSq7-AVVugVVi4Oh_fPKxJBqheO9TXsS15tXtCpzdbkyezaqc6hmFjDN2W8GecFiNaLPyf_APKn-tWYkYwu9tnGVlYjVj8ycBjQOm22cqGWhjwr79r9so1l7BGZEwcjMRrX0o48tBz4DyPhLYNi-qvBk6VYbOwpJb_6f3FftGjz1yeF1dUudcg9Xg2pmXZi-zIRDDG7SbTW5Litw4" />
<div className="absolute inset-0 bg-gradient-to-t from-on-background/70 to-transparent flex items-end p-space-sm">
<span className="text-surface font-label-sm text-label-sm font-medium">Hero Image: hero_aerobics_zambia_01.jpg</span>
</div>
</div>
{/* Quick Actions Bar */}
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Edit Content</span>
</button>
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">image</span>
<span>Replace Image</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
</div>
</div>
{/* Section 2: Institutional Credibility / Partner Ticker */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">2</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Institutional Credibility &amp; Partner Ticker</h3>
<span className="font-label-sm text-label-sm text-outline">Affiliated corporate logos &amp; accreditation badges</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Partner Ticker&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Edit Logos</span>
</button>
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">title</span>
<span>Change Heading</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
</div>
</div>
{/* Section 3: Comprehensive Movement Disciplines Grid */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">3</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Movement Disciplines Grid</h3>
<span className="font-label-sm text-label-sm text-outline">Card mosaic: Aerobics, Functional Strength, Yoga, Cardio</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Movement Disciplines&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Manage 6 Items</span>
</button>
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">swap_vert</span>
<span>Reorder Items</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
</div>
</div>
{/* Section 4: Aerobics Mania Showcase Feature */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">4</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Aerobics Mania Showcase Feature</h3>
<span className="font-label-sm text-label-sm text-outline">Spotlight callout for Zambia&#39;s premier fitness festival</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Aerobics Mania Showcase&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="relative w-full h-20 rounded-lg overflow-hidden bg-surface-container-high mt-1">
<img className="w-full h-full object-cover" data-alt="Excited diverse crowd at Aerobics Mania festival in Lusaka Zambia jumping with glow bands and high energy fitness coaches on stage with stage lighting and music" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3b7Aph7P_r2X99avurrp-V3s0yn3AUhXxHxXmCMxxrsteJhZ_F8khN4YP52rLryi1opflsvwximd3M-GyFWbWFuWT5ht6xDmCRSxASQIxl7u-2dsQRR7vzXnlShE1wV_p8Tz0Im4GDIkZbEFeHH508yG8Zjmu6B8Xa9wvJtfnE1PJdqceitUxEZvQT6s4Y60UCKzfP9JXzyP675Cd2RPqbzlNk2v8n6rD-lPMOrU" />
<div className="absolute inset-0 bg-gradient-to-t from-on-background/70 to-transparent flex items-end p-space-sm">
<span className="text-surface font-label-sm text-label-sm font-medium">Showcase: aerobics_mania_banner_2025.jpg</span>
</div>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Edit Feature</span>
</button>
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">image</span>
<span>Replace Media</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-warning font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-warning"></span> Draft Saved
            </span>
</div>
</div>
{/* Section 5: Founder's Story & Ethos (Makungo Muyembe) */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">5</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Founder&#39;s Story &amp; Ethos</h3>
<span className="font-label-sm text-label-sm text-outline">Makungo Muyembe biography, philosophy &amp; credentials</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Founder Ethos&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Edit Biography</span>
</button>
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">portrait</span>
<span>Portrait</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
</div>
</div>
{/* Section 6: Final Community CTA Banner */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">6</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Community Conversion CTA Banner</h3>
<span className="font-label-sm text-label-sm text-outline">Full-width lead capture and registration prompt</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Conversion Banner&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Edit CTA</span>
</button>
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">link</span>
<span>Button Target</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
</div>
</div>
{/* Section 7: Footer & Brand Links */}
<div className="section-card bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm min-w-0">
<div className="cursor-grab active:cursor-grabbing text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[20px]">drag_indicator</span>
</div>
<span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">7</span>
<div className="flex flex-col min-w-0">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Universal Footer &amp; Directory</h3>
<span className="font-label-sm text-label-sm text-outline">Lusaka address, social channels, copyright notice</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked className="sr-only peer" onchange="toggleSectionState(this, &#39;Footer&#39;)" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
<div className="flex items-center gap-1">
<button className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>Edit Links &amp; Legal</span>
</button>
</div>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Published
            </span>
</div>
</div>
</div>
{/* Add New Custom Section Block Button */}
<button className="w-full py-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high text-primary font-label-lg text-label-lg font-semibold flex items-center justify-center gap-space-xs transition-colors shadow-sm">
<span className="material-symbols-outlined text-[20px]">add_circle</span>
<span>Append New Modular Block to Page</span>
</button>
{/* Section Actions Floating Card */}
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between gap-space-sm shadow-sm">
<div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-outline text-[18px]">info</span>
<span>Draft changes are auto-cached</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="px-space-md py-1.5 rounded-full bg-surface-container-highest hover:bg-surface-container-high text-on-surface font-label-md text-label-md font-semibold transition-colors">
            Save Draft
          </button>
<button className="px-space-md py-1.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-colors">
            Publish Page Now
          </button>
</div>
</div>
</div>
</div>
{/* Content Editor Modal (Hidden by default) */}
<div className="fixed inset-0 z-50 bg-on-background/50 backdrop-blur-sm hidden items-center justify-center p-space-md" id="contentEditorModal">
<div className="bg-surface-container-lowest max-w-2xl w-full rounded-2xl shadow-2xl p-space-lg flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[24px]">edit_note</span>
<h3 className="font-title-lg text-title-lg text-on-surface font-semibold" id="modalSectionTitle">Edit Section Content</h3>
</div>
<button className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container-high">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="flex flex-col gap-space-md mt-space-xs">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">Section Headline</label>
<input className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-body-md text-body-md border-none outline-none focus:ring-2 focus:ring-primary" id="modalHeadlineInput" type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">Body Description / Subtext</label>
<textarea className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-body-md text-body-md border-none outline-none focus:ring-2 focus:ring-primary resize-none" id="modalSubtextInput" rows="4"></textarea>
</div>
<div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-outline text-[20px]">public</span>
<span className="font-label-md text-label-md text-on-surface font-medium">Visibility Status:</span>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-semibold">Active &amp; Visible</span>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-sm">
<button className="px-space-lg py-2 rounded-full text-on-surface-variant hover:bg-surface-container-high font-label-lg text-label-lg">
          Cancel
        </button>
<button className="px-space-lg py-2 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-semibold shadow-sm">
          Save Section Changes
        </button>
</div>
</div>
</div>
{/* Website Full Live Preview Modal (Hidden by default) */}
<div className="fixed inset-0 z-50 bg-on-background/70 backdrop-blur-md hidden items-center justify-center p-space-md" id="fullPreviewModal">
<div className="bg-surface-container-lowest max-w-5xl w-full h-[921px] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
{/* Preview Browser Frame Header */}
<div className="bg-surface-container px-space-lg py-space-sm flex items-center justify-between shrink-0">
<div className="flex items-center gap-space-sm">
<div className="flex items-center gap-1.5">
<span className="w-3 h-3 rounded-full bg-error"></span>
<span className="w-3 h-3 rounded-full bg-warning"></span>
<span className="w-3 h-3 rounded-full bg-success"></span>
</div>
<div className="flex items-center gap-space-xs px-space-md py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm font-mono ml-space-sm w-72 truncate">
<span className="material-symbols-outlined text-[14px] text-success">lock</span>
<span>https://definedstylefitness.com/preview</span>
</div>
</div>
<div className="flex items-center gap-space-xs">
<div className="flex items-center bg-surface-container-highest rounded-lg p-0.5">
<button className="p-1 rounded bg-surface text-primary shadow-xs" title="Desktop Preview">
<span className="material-symbols-outlined text-[18px]">desktop_windows</span>
</button>
<button className="p-1 rounded text-outline hover:text-on-surface" title="Tablet Preview">
<span className="material-symbols-outlined text-[18px]">tablet_mac</span>
</button>
<button className="p-1 rounded text-outline hover:text-on-surface" title="Mobile Preview">
<span className="material-symbols-outlined text-[18px]">phone_iphone</span>
</button>
</div>
<button className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container-high ml-space-sm">
<span className="material-symbols-outlined text-[22px]">close</span>
</button>
</div>
</div>
{/* Preview Mock Canvas */}
<div className="flex-1 overflow-y-auto bg-surface p-space-xl flex flex-col gap-space-xl">
{/* Mock Hero in Preview */}
<div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-md flex items-center">
<img className="absolute inset-0 w-full h-full object-cover" data-alt="High energy modern gym fitness center in Lusaka with bright daylight, members training on contemporary conditioning machines and turf sprint track" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDteojAbIv_T5Av1t9QU1OU6NaUAXRWndlnVuidipVDaKlBQD1RwUtDt7IBaGiZqox9fhhP3eVwA4P9JkXrL91iN3NIHOhrtYRUvmM2feRNS3QjjdEutOdbgz4qbKCGJ1MJh5j20YJjbc5qVnlEfCyZJ6FWUi9oCqimVkR67cA95yMmox29HYhqffciES0P7l52kHpTWVZH7lyK4y4caGxe2U1xmQiV7j9d39hT8Kc" />
<div className="absolute inset-0 bg-gradient-to-r from-on-background/90 via-on-background/60 to-transparent"></div>
<div className="relative z-10 p-space-xl max-w-xl flex flex-col gap-space-sm">
<span className="px-space-sm py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm font-semibold w-max">Defined Style Zambia</span>
<h2 className="font-headline-lg text-headline-lg text-surface font-bold leading-tight">Elevating Zambia&#39;s Health Standard Through Science &amp; Community</h2>
<p className="font-body-md text-body-md text-surface-variant">Join Zambia&#39;s premier fitness institution. Corporate memberships, Aerobics Mania, and high-performance training.</p>
<div className="flex items-center gap-space-sm mt-space-sm">
<button className="px-space-lg py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md font-semibold">Join Today</button>
<button className="px-space-lg py-2 rounded-full bg-surface/20 text-surface backdrop-blur-sm font-label-md text-label-md font-medium">Explore Programmes</button>
</div>
</div>
</div>
{/* Mock Logos Grid in Preview */}
<div className="bg-surface-container-low p-space-lg rounded-xl flex flex-col items-center gap-space-md">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Trusted by leading institutional organizations</span>
<div className="flex flex-wrap items-center justify-center gap-space-xl text-on-surface-variant font-title-sm text-title-sm font-bold opacity-70">
<span>STANDARD CHARTERED ZAMBIA</span>
<span>•</span>
<span>MINISTRY OF HEALTH</span>
<span>•</span>
<span>LAFARGE ZAMBIA</span>
<span>•</span>
<span>ZAMBEEF PRODUCTS</span>
</div>
</div>
</div>
{/* Preview Footer */}
<div className="bg-surface-container p-space-md flex items-center justify-between shrink-0">
<span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-success"></span> Preview rendered using real-time staged CMS data
        </span>
<button className="px-space-lg py-1.5 rounded-full bg-primary text-on-primary font-label-md text-label-md font-semibold">
          Approve &amp; Publish Production
        </button>
</div>
</div>
</div>
{/* Notification Toast Container */}
<div className="fixed bottom-6 right-6 z-50 transform translate-y-20 opacity-0 transition-all duration-300 pointer-events-none bg-inverse-surface text-inverse-on-surface px-space-lg py-space-sm rounded-xl shadow-xl flex items-center gap-space-sm font-body-sm text-body-sm" id="toastMessage">
<span className="material-symbols-outlined text-success text-[20px]">check_circle</span>
<span id="toastContent">Operation executed successfully</span>
</div>
</div>
<script>
  // Simple interactive logic for the Website Page Manager CMS Screen
  function filterPages() {
    const input = document.getElementById('pageSearchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#pagesListContainer .page-row');
    rows.forEach(row => {
      const text = row.innerText.toLowerCase();
      row.style.display = text.includes(input) ? 'flex' : 'none';
    });
  }

  function selectPageForInspection(pageKey) {
    const rows = document.querySelectorAll('#pagesListContainer .page-row');
    rows.forEach(r => {
      r.classList.remove('ring-2', 'ring-primary');
      const badge = r.querySelector('.inspect-badge');
      if (badge) badge.remove();
    });

    const activeRow = document.querySelector(`[data-page-key="${pageKey}"]`);
    if (activeRow) {
      activeRow.classList.add('ring-2', 'ring-primary');
    }

    const titleMap = {
      'home': 'Home Page (/) Sections',
      'about': 'About Us (/about) Sections',
      'programmes': 'Our Programmes (/programmes) Sections',
      'corporate': 'Corporate Wellness (/corporate) Sections',
      'events': 'Events & Marathons (/events) Sections',
      'aerobics-mania': 'Aerobics Mania (/aerobics-mania) Sections',
      'partners': 'Partners & Sponsors (/partners) Sections',
      'news': 'News & Media (/news) Sections',
      'contact': 'Contact Us (/contact) Sections'
    };

    const header = document.getElementById('inspectedPageTitle');
    if (header && titleMap[pageKey]) {
      header.innerText = titleMap[pageKey];
    }
    triggerToast('Loaded ' + (titleMap[pageKey] || 'page'));
  }

  function togglePreviewModal(open) {
    const modal = document.getElementById('fullPreviewModal');
    if (open) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    } else {
      modal.classList.remove('flex');
      modal.classList.add('hidden');
    }
  }

  function openEditModal(title, headline, subtext) {
    document.getElementById('modalSectionTitle').innerText = 'Edit: ' + title;
    document.getElementById('modalHeadlineInput').value = headline || '';
    document.getElementById('modalSubtextInput').value = subtext || '';
    const modal = document.getElementById('contentEditorModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeEditModal() {
    const modal = document.getElementById('contentEditorModal');
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }

  function saveModalEdit() {
    closeEditModal();
    triggerToast('Section content updated and cached in draft staging.');
  }

  function openHeadingsModal(sectionName) {
    openEditModal(sectionName, 'Custom Headline for ' + sectionName, 'Subtitle or auxiliary narrative text.');
  }

  function triggerImageReplace(target) {
    triggerToast('Opened Media Library selector for: ' + target);
  }

  function toggleSectionState(checkbox, sectionName) {
    const state = checkbox.checked ? 'Enabled & Visible' : 'Hidden from Live View';
    triggerToast(sectionName + ': ' + state);
  }

  function publishPendingChanges() {
    triggerToast('All 49 sections deployed live to DefinedStyleFitness.com!');
  }

  function previewSinglePage() {
    togglePreviewModal(true);
  }

  function openNewSectionDialog() {
    openEditModal('New Modular Block', 'New Section Heading', 'Provide descriptive content for this newly added block.');
  }

  function triggerToast(text) {
    const toast = document.getElementById('toastMessage');
    const content = document.getElementById('toastContent');
    content.innerText = text;
    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 3200);
  }
</script>
    </div>
  )
}
