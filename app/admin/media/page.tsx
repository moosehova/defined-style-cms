export const dynamic = 'force-dynamic'

export default function MediaLibraryPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Top Stats & Header Bar */}
<div className="flex flex-col gap-space-md mb-space-lg">
{/* Breadcrumbs & Live Meta */}
<div className="flex flex-wrap items-center justify-between gap-space-sm">
<nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
<a className="hover:text-primary transition-colors" href="#">CMS Portal</a>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-surface font-semibold">Media Library</span>
</nav>
{/* Supabase Bucket Status Badge */}
<div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-xs rounded-full shadow-sm">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
<span className="font-label-sm text-label-sm font-medium text-on-surface">Supabase: <span className="font-mono text-primary font-semibold">dsf-media-prod</span></span>
</div>
<span className="text-outline-variant font-light">•</span>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-outline">database</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">Storage: <strong className="text-on-surface font-semibold">14.8 MB</strong> / 10 GB</span>
</div>
<div className="w-16 h-1.5 rounded-full bg-surface-container-highest overflow-hidden ml-1">
<div className="h-full bg-primary rounded-full" style="width: 2.4%;"></div>
</div>
</div>
</div>
{/* Title & Main Actions Row */}
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div>
<h1 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Central Media &amp; Asset Library</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-4xl mt-space-xs">
          Centralized Supabase Storage asset repository. Upload, organize, tag, and reuse photography, event posters, brand marks, and video clips across all public website pages and CMS managers.
        </p>
</div>
{/* Action CTAs */}
<div className="flex items-center gap-space-sm shrink-0">
<button className="flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-medium shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px]">checklist</span>
<span>Bulk Actions</span>
</button>
<button className="flex items-center gap-space-sm px-space-lg py-space-xs rounded-full bg-primary text-on-primary hover:bg-primary-container transition-all font-label-lg text-label-lg font-semibold shadow-md active:scale-95" id="uploadBtn" type="button">
<span className="material-symbols-outlined text-[20px]">cloud_upload</span>
<span>+ Upload New Media</span>
</button>
</div>
</div>
</div>
{/* Search, Filter & Toolbar Band */}
<div className="bg-surface-container-low p-space-md rounded-2xl shadow-sm flex flex-col gap-space-md mb-space-lg">
{/* Search Bar and Dropdown Controls */}
<div className="flex flex-col md:flex-row items-center gap-space-md justify-between">
<div className="relative w-full md:max-w-xl">
<span className="material-symbols-outlined absolute left-space-md top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
<input className="w-full pl-11 pr-space-md py-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl outline-none placeholder:text-outline shadow-sm transition-all focus:ring-2 focus:ring-primary/20" id="mediaSearchInput" placeholder="Search media by filename, alt text, or tag..." type="text" />
<button className="absolute right-space-sm top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1">
<span className="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
{/* Filter Controls & View Modes */}
<div className="flex flex-wrap items-center gap-space-sm w-full md:w-auto justify-end">
{/* Media Type Select */}
<div className="flex items-center bg-surface-container-lowest rounded-xl px-space-md py-space-xs shadow-sm">
<span className="material-symbols-outlined text-[18px] text-outline mr-space-xs">filter_alt</span>
<select className="bg-transparent border-none text-on-surface font-label-md text-label-md outline-none cursor-pointer py-1">
<option>All Types</option>
<option>Images (PNG, JPG, WebP)</option>
<option>Brand SVGs &amp; Icons</option>
<option>Videos (MP4)</option>
<option>Documents (PDF)</option>
</select>
</div>
{/* Sort Selector */}
<div className="flex items-center bg-surface-container-lowest rounded-xl px-space-md py-space-xs shadow-sm">
<span className="material-symbols-outlined text-[18px] text-outline mr-space-xs">sort</span>
<select className="bg-transparent border-none text-on-surface font-label-md text-label-md outline-none cursor-pointer py-1">
<option>Newest Uploads</option>
<option>File Size (Largest)</option>
<option>File Size (Smallest)</option>
<option>Most Used In CMS</option>
<option>Alphabetical (A-Z)</option>
</select>
</div>
{/* Layout Mode Toggle */}
<div className="flex items-center bg-surface-container p-1 rounded-xl shadow-inner">
<button className="p-space-xs rounded-lg bg-surface-container-lowest text-primary shadow-sm" title="Grid View">
<span className="material-symbols-outlined text-[20px]">grid_view</span>
</button>
<button className="p-space-xs rounded-lg text-outline hover:text-on-surface transition-colors" title="Table List View">
<span className="material-symbols-outlined text-[20px]">view_list</span>
</button>
</div>
</div>
</div>
{/* Category Chips Strip */}
<div className="flex items-center gap-space-xs overflow-x-auto pb-1 text-nowrap">
<button className="px-space-md py-1.5 rounded-lg bg-secondary-container text-on-secondary-fixed font-label-md text-label-md font-semibold shadow-xs flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px]">check</span>
<span>All Assets (12)</span>
</button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md">
        Brand Logos (2)
      </button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md">
        Hero Banners (3)
      </button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md">
        Aerobics Mania (4)
      </button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md">
        Corporate Sessions (2)
      </button>
<button className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-md text-label-md">
        Event Posters (1)
      </button>
</div>
</div>
{/* Workspace Split: Media Grid (Left 8 Cols) + Inspector Detail Drawer (Right 4 Cols) */}
<div className="grid grid-cols-12 gap-space-lg items-start">
{/* Left: Gallery Grid (Col 12 -> Col 8) */}
<div className="col-span-12 xl:col-span-8 flex flex-col gap-space-md">
{/* Media Cards Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-space-md" id="mediaGridContainer">
{/* CARD 1: Selected / Inspected */}
<div className="relative bg-surface-container-lowest rounded-2xl p-space-md shadow-md ring-2 ring-primary transition-all duration-200 cursor-pointer group flex flex-col justify-between" data-asset-id="1">
<div className="absolute top-space-md right-space-md z-10 flex items-center gap-1 bg-surface-container-lowest/90 backdrop-blur-md px-2 py-1 rounded-full shadow-xs">
<span className="material-symbols-outlined text-primary text-[18px]">verified</span>
<span className="font-label-sm text-label-sm text-primary font-bold">Active</span>
</div>
{/* Thumbnail Box */}
<div className="w-full h-48 rounded-xl bg-surface-container-low flex items-center justify-center p-space-lg overflow-hidden relative group-hover:bg-surface-container transition-colors">
<img alt="Defined Style official running logo mark" className="max-h-full max-w-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300" src="/placeholder.jpg" />
<div className="absolute bottom-2 left-2 bg-inverse-surface/80 text-inverse-on-surface px-2 py-0.5 rounded font-mono font-label-sm text-label-sm">
              PNG
            </div>
</div>
{/* Metadata Summary */}
<div className="mt-space-md">
<div className="flex items-start justify-between gap-2">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate" title="DSF Logo@4x.png">DSF Logo@4x.png</h3>
<span className="bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider shrink-0">Logo</span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant mt-1 flex items-center gap-2">
<span>1820 × 720</span>
<span>•</span>
<span>240 KB</span>
<span>•</span>
<span className="text-success font-medium">9 CMS pages</span>
</p>
<div className="mt-space-sm pt-space-xs border-t-0 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">link</span>
                Used in Header, Footer, +7
              </span>
<span className="text-primary font-medium group-hover:underline">Inspecting</span>
</div>
</div>
</div>
{/* CARD 2: Aerobics Mania Brand Asset */}
<div className="relative bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md hover:bg-surface-container-low transition-all duration-200 cursor-pointer group flex flex-col justify-between" data-asset-id="2">
<div className="w-full h-48 rounded-xl bg-surface-container-low flex items-center justify-center p-space-lg overflow-hidden relative group-hover:bg-surface-container transition-colors">
{/* Aerobics Mania Green Emblem Placeholder/Illustration */}
<div className="w-28 h-28 rounded-full bg-gradient-to-tr from-success via-[#84cc16] to-[#a3e635] flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
<span className="material-symbols-outlined text-surface-container-lowest text-[44px]">fitness_center</span>
</div>
<div className="absolute bottom-2 left-2 bg-inverse-surface/80 text-inverse-on-surface px-2 py-0.5 rounded font-mono font-label-sm text-label-sm">
              PNG
            </div>
</div>
{/* Metadata Summary */}
<div className="mt-space-md">
<div className="flex items-start justify-between gap-2">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate" title="Asset 15@4x.png">Asset 15@4x.png</h3>
<span className="bg-secondary-container text-on-secondary-fixed px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider shrink-0">Sub-brand</span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant mt-1 flex items-center gap-2">
<span>802 × 732</span>
<span>•</span>
<span>180 KB</span>
<span>•</span>
<span className="text-success font-medium">6 CMS pages</span>
</p>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">link</span>
                Aerobics Mania &amp; Settings
              </span>
<span className="text-outline group-hover:text-primary transition-colors font-medium">Click to Inspect</span>
</div>
</div>
</div>
{/* CARD 3: Hero Aerobics Stadium */}
<div className="relative bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md hover:bg-surface-container-low transition-all duration-200 cursor-pointer group flex flex-col justify-between" data-asset-id="3">
<div className="w-full h-48 rounded-xl bg-surface-container overflow-hidden relative">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Vibrant outdoor aerobics fitness session hosted at a sunny Lusaka athletic stadium in Zambia. Diverse energetic crowd exercising in unison led by high-energy fitness instructors on stage. Vivid blue sky and green turf with branded royal blue Defined Style banners in the background, sharp professional sports photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvnkCG_0GvDPzcriapylRjBvVuMsVA2f8PStngR0yDk_Yb7rWE7G1i82L14pyIbA7YxoDa0Zchqi55A3xF1pVRhOQ9WYzcIusd049N1vCoczFuIXVVkQomvf9tv5YDCkCicdXWhKrHar6RknORLpYuhmOhh-1MK5TEef4icdfqKRRCEhAQpt5gCD2UzXCsuuuWqeLvI88KP3H4S10354OL9fqERdUozyDpJ0a07kk" />
<div className="absolute bottom-2 left-2 bg-inverse-surface/80 text-inverse-on-surface px-2 py-0.5 rounded font-mono font-label-sm text-label-sm">
              WebP
            </div>
<div className="absolute top-2 right-2 bg-surface-container-lowest/80 backdrop-blur-xs px-2 py-0.5 rounded font-label-sm text-label-sm font-semibold text-on-surface">
              1.2 MB
            </div>
</div>
{/* Metadata Summary */}
<div className="mt-space-md">
<div className="flex items-start justify-between gap-2">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate" title="hero_aerobics_stadium.webp">hero_aerobics_stadium.webp</h3>
<span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider shrink-0">Banner</span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant mt-1 flex items-center gap-2">
<span>1920 × 1080</span>
<span>•</span>
<span>High-Res</span>
<span>•</span>
<span className="text-success font-medium">Home, Aerobics</span>
</p>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">link</span>
                Home Hero &amp; Mania page
              </span>
<span className="text-outline group-hover:text-primary transition-colors font-medium">Click to Inspect</span>
</div>
</div>
</div>
{/* CARD 4: Corporate Wellness Session */}
<div className="relative bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md hover:bg-surface-container-low transition-all duration-200 cursor-pointer group flex flex-col justify-between" data-asset-id="4">
<div className="w-full h-48 rounded-xl bg-surface-container overflow-hidden relative">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Professional corporate wellness group stretching and yoga workshop inside a modern sunlit executive office conference room in Lusaka Zambia. Corporate team members in branded athletic wear guided by certified Defined Style wellness consultants, clean corporate ambiance, bright natural lighting with royal blue accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUOcHXGDjzEs_Ce9qYoouwJobRSQJwD1sYYU6ZqckS1Om-XPWAVwVaysYUKo5xeGpnrjQjgn7nleqYIafj_GEc8jVqFwvwgrVr1IwwG7uojPHGmh3GdVGh1d1BGuJpgrKHkbaBmNiSm508O9TlXPAUNFd_t8zmT-fd8Ofbfyp9UgAMtXUopiAx2JewZTvvuGwog-fw0JG-yH4cAh1YZ6qzyPy9b-Xeuarkrq5kGXg" />
<div className="absolute bottom-2 left-2 bg-inverse-surface/80 text-inverse-on-surface px-2 py-0.5 rounded font-mono font-label-sm text-label-sm">
              WebP
            </div>
<div className="absolute top-2 right-2 bg-surface-container-lowest/80 backdrop-blur-xs px-2 py-0.5 rounded font-label-sm text-label-sm font-semibold text-on-surface">
              650 KB
            </div>
</div>
{/* Metadata Summary */}
<div className="mt-space-md">
<div className="flex items-start justify-between gap-2">
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold truncate" title="corporate_wellness_session.webp">corporate_wellness_session.webp</h3>
<span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider shrink-0">Corporate</span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant mt-1 flex items-center gap-2">
<span>1200 × 800</span>
<span>•</span>
<span>Medium</span>
<span>•</span>
<span className="text-success font-medium">Corporate Wellness</span>
</p>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">link</span>
                Wellness Service Page
              </span>
<span className="text-outline group-hover:text-primary transition-colors font-medium">Click to Inspect</span>
</div>
</div>
</div>
</div>
{/* Quick CDN Health & Usage Footer */}
<div className="bg-surface-container-high/60 rounded-2xl p-space-md flex flex-col md:flex-row items-center justify-between gap-space-sm mt-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[22px]">cloud_sync</span>
<span className="font-body-sm text-body-sm text-on-surface">
            Global CDN caching active on all Supabase endpoints. Images automatically served via edge nodes.
          </span>
</div>
<a className="font-label-sm text-label-sm text-primary font-bold hover:underline shrink-0" href="#">Purge CDN Cache</a>
</div>
</div>
{/* Right: Asset Inspector & Metadata Editor Drawer (Col 12 -> Col 4) */}
<div className="col-span-12 xl:col-span-4 bg-surface-container-low rounded-3xl p-space-lg shadow-sm flex flex-col gap-space-lg sticky top-20">
{/* Drawer Header */}
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[22px]">info</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Asset Details &amp; Metadata</h2>
</div>
<span className="font-label-sm text-label-sm bg-success/10 text-success px-2 py-0.5 rounded-full font-bold">Public CDN</span>
</div>
{/* Live Asset Preview Window */}
<div className="flex flex-col gap-space-xs">
<div className="w-full h-44 rounded-2xl bg-surface-container-lowest flex items-center justify-center p-space-md shadow-inner relative overflow-hidden group">
<img alt="Defined Style Brandmark" className="max-h-full max-w-full object-contain" id="inspectorPreviewImg" src="/placeholder.jpg" />
<div className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-space-sm">
<a className="p-space-xs rounded-full bg-surface-container-lowest text-on-surface shadow hover:scale-110 transition-transform" href="https://lh3.googleusercontent.com/aida/ALJJyrCY0Cdevg546lu-fMfRbKlFncFoH5sxpaqMe_0Mogr5SK6Zwr8wl2EMbQE_pNNMkFl3XRXR2F43dtARJmx71T-NwzheS1r1Dtfz043G7sB3SSIVL-0AsdZ_l2eccxOWPbOAWab-aYoNeynXcIVyOZeImMWF4YDx-vU1fGdFSoW2iciJeHZdvVs4GHOTJxu219OHVzc_gerM3KHnf_VfMFH-1F6cESSHjVsRNizN3HrCbYvPg9TVCHfXFT4" target="_blank">
<span className="material-symbols-outlined text-[18px]">zoom_in</span>
</a>
</div>
</div>
{/* File System Specs Table */}
<div className="grid grid-cols-2 gap-x-space-md gap-y-1 bg-surface-container p-space-md rounded-xl text-on-surface-variant font-label-sm text-label-sm mt-space-xs">
<div><span className="text-outline">File:</span> <strong className="text-on-surface font-semibold font-mono" id="inspectorFileName">DSF Logo@4x.png</strong></div>
<div><span className="text-outline">Size:</span> <span className="text-on-surface" id="inspectorFileSize">240.4 KB</span></div>
<div><span className="text-outline">MIME:</span> <span className="text-on-surface font-mono" id="inspectorFileMime">image/png</span></div>
<div><span className="text-outline">Dimensions:</span> <span className="text-on-surface" id="inspectorFileDimensions">1820 × 720</span></div>
<div className="col-span-2"><span className="text-outline">Uploaded:</span> <span className="text-on-surface font-medium" id="inspectorUploadDate">Today at 10:14 AM by Makungo M.</span></div>
</div>
</div>
{/* Public CDN URL Field with Copy Button */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-semibold">Supabase Storage CDN URL</label>
<div className="flex items-center bg-surface-container-lowest rounded-xl p-1 shadow-sm">
<input className="bg-transparent border-none outline-none font-mono text-[11px] text-on-surface-variant px-space-sm w-full truncate" id="supabaseUrlInput" readonly type="text" value="https://qmbvzyjtsptawpzkbcvf.supabase.co/storage/v1/object/public/dsf-media-prod/branding/DSF-Logo-4x.png" />
<button className="shrink-0 flex items-center gap-1 bg-secondary-container hover:bg-surface-container-high text-on-secondary-fixed px-space-md py-1.5 rounded-lg font-label-sm text-label-sm font-semibold transition-colors" type="button">
<span className="material-symbols-outlined text-[14px]">content_copy</span>
<span>Copy</span>
</button>
</div>
</div>
{/* Editable Content Form */}
<form className="flex flex-col gap-space-md" onsubmit="event.preventDefault(); alert(&#39;Media asset metadata saved to Supabase database!&#39;);">
{/* Asset Title */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-semibold">Asset Title</label>
<input className="w-full px-space-md py-space-xs rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-body-sm outline-none shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" type="text" value="Defined Style Primary Corporate Logo" />
</div>
{/* Alt Text */}
<div className="flex flex-col gap-1">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface font-semibold">Alt Text (Accessibility &amp; SEO)</label>
<span className="font-label-sm text-label-sm text-outline">Recommended</span>
</div>
<textarea className="w-full px-space-md py-space-xs rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-body-sm outline-none shadow-sm focus:ring-2 focus:ring-primary/20 transition-all resize-none" rows="2">Defined Style Health &amp; Fitness Zambia official logo with running silhouette</textarea>
</div>
{/* Caption / Usage Note */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-semibold">Caption / Usage Note</label>
<input className="w-full px-space-md py-space-xs rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-body-sm outline-none shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" type="text" value="Primary dual-color corporate mark" />
</div>
{/* Category Dropdown */}
<div className="flex flex-col gap-1">
<label className="font-label-md text-label-md text-on-surface font-semibold">CMS Category</label>
<div className="relative bg-surface-container-lowest rounded-xl shadow-sm">
<select className="w-full appearance-none bg-transparent px-space-md py-space-xs text-on-surface font-body-sm text-body-sm outline-none cursor-pointer">
<option selected>Brand Logos</option>
<option>Hero Banners</option>
<option>Aerobics Mania</option>
<option>Corporate Sessions</option>
<option>Event Posters</option>
</select>
<span className="material-symbols-outlined absolute right-space-sm top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">expand_more</span>
</div>
</div>
{/* Save Metadata CTA */}
<button className="w-full mt-space-xs py-space-xs rounded-full bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-semibold shadow-sm transition-all" type="submit">
          Save Metadata
        </button>
</form>
{/* Storage Operations & Danger Zone */}
<div className="pt-space-md flex flex-col gap-space-xs">
<p className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold mb-1">Asset Actions</p>
<div className="grid grid-cols-2 gap-space-xs">
<button className="flex items-center justify-center gap-space-xs py-space-xs px-space-sm rounded-xl bg-surface-container-highest hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">sync</span>
<span>Replace Asset</span>
</button>
<button className="flex items-center justify-center gap-space-xs py-space-xs px-space-sm rounded-xl bg-surface-container-highest hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">download</span>
<span>Download</span>
</button>
</div>
{/* Danger Delete Button */}
<button className="w-full mt-space-xs flex items-center justify-center gap-space-xs py-space-xs px-space-sm rounded-xl bg-error-container/60 hover:bg-error-container text-on-error-container font-label-md text-label-md font-semibold transition-colors" type="button">
<span className="material-symbols-outlined text-[18px]">delete_forever</span>
<span>Delete from Storage</span>
</button>
</div>
</div>
</div>
{/* Interactive JavaScript for CMS Selection & Quick Search Feedback */}
<script>
    (function initMediaLibraryInteractions() {
      const cards = document.querySelectorAll('#mediaGridContainer > div');
      const fileNameEl = document.getElementById('inspectorFileName');
      const previewImgEl = document.getElementById('inspectorPreviewImg');
      const sizeEl = document.getElementById('inspectorFileSize');
      const dimEl = document.getElementById('inspectorFileDimensions');
      const mimeEl = document.getElementById('inspectorFileMime');
      const cdnUrlInput = document.getElementById('supabaseUrlInput');

      const assetDatabase = {
        "1": {
          name: "DSF Logo@4x.png",
          src: "https://lh3.googleusercontent.com/aida/ALJJyrCY0Cdevg546lu-fMfRbKlFncFoH5sxpaqMe_0Mogr5SK6Zwr8wl2EMbQE_pNNMkFl3XRXR2F43dtARJmx71T-NwzheS1r1Dtfz043G7sB3SSIVL-0AsdZ_l2eccxOWPbOAWab-aYoNeynXcIVyOZeImMWF4YDx-vU1fGdFSoW2iciJeHZdvVs4GHOTJxu219OHVzc_gerM3KHnf_VfMFH-1F6cESSHjVsRNizN3HrCbYvPg9TVCHfXFT4",
          size: "240.4 KB",
          dim: "1820 × 720",
          mime: "image/png",
          url: "https://qmbvzyjtsptawpzkbcvf.supabase.co/storage/v1/object/public/dsf-media-prod/branding/DSF-Logo-4x.png"
        },
        "2": {
          name: "Asset 15@4x.png",
          src: "https://lh3.googleusercontent.com/aida/ALJJyrCY0Cdevg546lu-fMfRbKlFncFoH5sxpaqMe_0Mogr5SK6Zwr8wl2EMbQE_pNNMkFl3XRXR2F43dtARJmx71T-NwzheS1r1Dtfz043G7sB3SSIVL-0AsdZ_l2eccxOWPbOAWab-aYoNeynXcIVyOZeImMWF4YDx-vU1fGdFSoW2iciJeHZdvVs4GHOTJxu219OHVzc_gerM3KHnf_VfMFH-1F6cESSHjVsRNizN3HrCbYvPg9TVCHfXFT4",
          size: "180.2 KB",
          dim: "802 × 732",
          mime: "image/png",
          url: "https://qmbvzyjtsptawpzkbcvf.supabase.co/storage/v1/object/public/dsf-media-prod/sub-brands/Asset-15-4x.png"
        },
        "3": {
          name: "hero_aerobics_stadium.webp",
          src: "placeholder",
          size: "1.2 MB",
          dim: "1920 × 1080",
          mime: "image/webp",
          url: "https://qmbvzyjtsptawpzkbcvf.supabase.co/storage/v1/object/public/dsf-media-prod/banners/hero_aerobics_stadium.webp"
        },
        "4": {
          name: "corporate_wellness_session.webp",
          src: "placeholder",
          size: "650.8 KB",
          dim: "1200 × 800",
          mime: "image/webp",
          url: "https://qmbvzyjtsptawpzkbcvf.supabase.co/storage/v1/object/public/dsf-media-prod/corporate/corporate_wellness_session.webp"
        }
      };

      cards.forEach(card => {
        card.addEventListener('click', () => {
          // Reset previous card styles
          cards.forEach(c => {
            c.classList.remove('ring-2', 'ring-primary', 'shadow-md');
            c.classList.add('shadow-sm');
            const inspectingText = c.querySelector('.text-primary.font-medium');
            if (inspectingText && inspectingText.textContent === 'Inspecting') {
              inspectingText.textContent = 'Click to Inspect';
              inspectingText.classList.remove('text-primary');
              inspectingText.classList.add('text-outline');
            }
          });

          // Highlight clicked card
          card.classList.add('ring-2', 'ring-primary', 'shadow-md');
          card.classList.remove('shadow-sm');
          
          const label = card.querySelector('.group-hover\\:text-primary') || card.querySelector('.text-primary');
          if (label) {
            label.textContent = 'Inspecting';
            label.classList.add('text-primary');
            label.classList.remove('text-outline');
          }

          // Update Inspector panel data
          const id = card.getAttribute('data-asset-id');
          const data = assetDatabase[id];
          if (data) {
            fileNameEl.textContent = data.name;
            sizeEl.textContent = data.size;
            dimEl.textContent = data.dim;
            mimeEl.textContent = data.mime;
            cdnUrlInput.value = data.url;
            if (data.src === 'placeholder') {
              previewImgEl.src = 'placeholder';
              previewImgEl.setAttribute('data-alt', 'Defined Style high definition multimedia asset');
            } else {
              previewImgEl.src = data.src;
            }
          }
        });
      });

      // Quick visual search filter
      const searchInput = document.getElementById('mediaSearchInput');
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        cards.forEach(card => {
          const text = card.textContent.toLowerCase();
          if (text.includes(query)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });

      // Upload Trigger notification
      const uploadBtn = document.getElementById('uploadBtn');
      if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
          alert('Opening Supabase Drag & Drop Multi-file Uploader for bucket: dsf-media-prod (Max 50MB per file)');
        });
      }
    })();
  </script>
</div>
    </div>
  )
}
