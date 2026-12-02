export const dynamic = 'force-dynamic'

export default function WebsiteSettingsPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full">
{/* Top Breadcrumb & Executive Command Deck */}
<div className="flex flex-col gap-space-xs mb-space-lg">
<nav className="flex items-center gap-space-xs font-label-sm text-label-sm text-outline">
<span className="hover:text-primary cursor-pointer transition-colors">CMS Portal</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="hover:text-primary cursor-pointer transition-colors">Administration</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-surface font-semibold">Website Settings &amp; SEO</span>
</nav>
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pt-space-xs">
<div>
<h1 className="font-headline-md text-headline-md font-semibold text-on-surface tracking-tight">Website Settings, Branding &amp; Global Configuration</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-space-xs">
          Control global identity, verified public contact information, metadata, social links, and live synchronization across the Defined Style Zambia digital ecosystem.
        </p>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<button className="flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-variant transition-colors shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px]">history</span>
<span>Revert to Live</span>
</button>
<a className="flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-secondary-container text-on-secondary-fixed font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors shadow-sm" href="https://definedstylefitness.com" target="_blank">
<span className="material-symbols-outlined text-[18px]">open_in_new</span>
<span>Preview Live Site</span>
</a>
<button className="flex items-center gap-space-xs px-space-lg py-space-xs rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all shadow-md active:scale-95" id="save-btn" type="button">
<span className="material-symbols-outlined text-[18px]">cloud_done</span>
<span>Save Changes</span>
</button>
</div>
</div>
</div>
{/* Realtime Sync Notification Banner */}
<div className="mb-space-lg rounded-xl bg-surface-container-high p-space-md flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md shadow-sm">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[20px]">sync</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Immediate Realtime Edge Sync Active</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Changes committed here instantly update the public site header, footer, corporate portals, and OpenGraph crawler responses without rebuilding.</span>
</div>
</div>
<div className="flex items-center gap-space-sm">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-surface-container-lowest text-success font-label-sm text-label-sm font-semibold shadow-sm">
<span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
        Edge Cache TTL: 60s
      </span>
<span className="font-label-sm text-label-sm text-outline">Last published 14m ago by Makungo M.</span>
</div>
</div>
{/* Tab Navigation Rail (Tonal M3) */}
<div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs mb-space-lg bg-surface-container-low p-1.5 rounded-2xl shadow-sm">
<button className="tab-pill active flex items-center gap-space-xs px-space-lg py-space-xs rounded-xl font-label-lg text-label-lg transition-all bg-surface-container-lowest text-primary font-bold shadow-sm" data-tab="general">
<span className="material-symbols-outlined text-[18px]">badge</span>
<span>General &amp; Identity</span>
</button>
<button className="tab-pill flex items-center gap-space-xs px-space-lg py-space-xs rounded-xl font-label-lg text-label-lg transition-all text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high" data-tab="contact">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>Contact Details &amp; Channels</span>
</button>
<button className="tab-pill flex items-center gap-space-xs px-space-lg py-space-xs rounded-xl font-label-lg text-label-lg transition-all text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high" data-tab="seo">
<span className="material-symbols-outlined text-[18px]">travel_explore</span>
<span>Global SEO &amp; Social</span>
</button>
<button className="tab-pill flex items-center gap-space-xs px-space-lg py-space-xs rounded-xl font-label-lg text-label-lg transition-all text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high" data-tab="telemetry">
<span className="material-symbols-outlined text-[18px]">dns</span>
<span>System &amp; Supabase</span>
</button>
</div>
{/* Primary Tab Panels Wrapper */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
{/* LEFT 8-COL: Main Interactive Configurations */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
{/* SECTION 1: Identity & Branding */}
<section className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-lg" id="section-general">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[24px]">corporate_fare</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Organization Identity &amp; Branding</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">The core nomenclature and visual symbols rendered across the Republic of Zambia.</p>
</div>
</div>
<span className="px-space-sm py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">Identity Core</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Organization Official Name</label>
<div className="relative">
<input className="w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-highest transition-colors pr-10 shadow-inner" type="text" value="Defined Style Health &amp; Fitness Zambia" />
<span className="material-symbols-outlined absolute right-3 top-3 text-[18px] text-primary">verified</span>
</div>
<span className="font-label-sm text-label-sm text-outline">Registered Zambian sports club and wellness institution.</span>
</div>
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Brand Slogan &amp; Primary Mantra</label>
<input className="w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-highest transition-colors shadow-inner" type="text" value="Promoting Health &amp; Fitness in Zambia" />
<span className="font-label-sm text-label-sm text-outline">Featured under header logos and email dispatch footers.</span>
</div>
</div>
{/* Brand Asset Multi-Card */}
<div className="flex flex-col gap-space-md">
<span className="font-title-sm text-title-sm text-on-surface font-medium">Global Brand Assets &amp; Emblems</span>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* Primary DSF Logo */}
<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between gap-space-md shadow-sm group">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-outline">Primary Portal Mark</span>
<span className="text-success text-[18px] material-symbols-outlined" title="Active SVG/PNG">check_circle</span>
</div>
<div className="h-28 rounded-lg bg-surface-container-lowest flex items-center justify-center p-space-sm shadow-inner overflow-hidden">
<img alt="Defined Style Main Logo" className="max-h-16 w-auto object-contain transition-transform group-hover:scale-105" src="/placeholder.jpg" />
</div>
<div>
<p className="font-label-md text-label-md font-semibold text-on-surface truncate">DSF Logo@4x.png</p>
<p className="font-label-sm text-label-sm text-outline">512x180 PNG • Transparent</p>
</div>
<div className="flex items-center gap-space-xs pt-space-xs">
<button className="flex-1 py-1.5 px-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-variant font-label-sm text-label-sm font-semibold transition-colors flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">upload_file</span> Replace
                </button>
<button className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container transition-colors" title="Clear logo" type="button">
<span className="material-symbols-outlined text-[18px]">delete</span>
</button>
</div>
</div>
{/* Secondary Aerobics Mania Mark */}
<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between gap-space-md shadow-sm group">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-outline">Aerobics Mania Sub-Brand</span>
<span className="text-success text-[18px] material-symbols-outlined">check_circle</span>
</div>
<div className="h-28 rounded-lg bg-surface-container-lowest flex items-center justify-center p-space-sm shadow-inner overflow-hidden">
<div className="flex flex-col items-center justify-center text-center">
<span className="w-12 h-12 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-bold text-headline-sm">AM</span>
<span className="font-label-sm text-label-sm font-bold text-tertiary mt-1">AEROBICS MANIA</span>
</div>
</div>
<div>
<p className="font-label-md text-label-md font-semibold text-on-surface truncate">Asset 15@4x.png</p>
<p className="font-label-sm text-label-sm text-outline">480x480 PNG • Sub-Brand badge</p>
</div>
<div className="flex items-center gap-space-xs pt-space-xs">
<button className="flex-1 py-1.5 px-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-variant font-label-sm text-label-sm font-semibold transition-colors flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">upload_file</span> Replace
                </button>
<button className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container transition-colors" title="Clear logo" type="button">
<span className="material-symbols-outlined text-[18px]">delete</span>
</button>
</div>
</div>
{/* Browser Favicon & Touch Icon */}
<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between gap-space-md shadow-sm group">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-outline">Browser Favicon</span>
<span className="text-success text-[18px] material-symbols-outlined">check_circle</span>
</div>
<div className="h-28 rounded-lg bg-surface-container-lowest flex items-center justify-center p-space-sm shadow-inner">
<div className="w-14 h-14 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center shadow-md">
<span className="material-symbols-outlined text-[32px]">fitness_center</span>
</div>
</div>
<div>
<p className="font-label-md text-label-md font-semibold text-on-surface truncate">favicon-dsf-32x32.ico</p>
<p className="font-label-sm text-label-sm text-outline">32x32 / 64x64 multi-layer ICO</p>
</div>
<div className="flex items-center gap-space-xs pt-space-xs">
<button className="flex-1 py-1.5 px-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-variant font-label-sm text-label-sm font-semibold transition-colors flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">upload_file</span> Replace
                </button>
<button className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container transition-colors" title="Clear logo" type="button">
<span className="material-symbols-outlined text-[18px]">delete</span>
</button>
</div>
</div>
</div>
</div>
</section>
{/* SECTION 2: Official Verified Contact Channels */}
<section className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-lg" id="section-contact">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[24px]">contact_support</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Official Public Contact &amp; Dispatch Desk</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">The definitive source-of-truth for member registrations, corporate enquiries, and marathon hotlines.</p>
</div>
</div>
<span className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-success text-on-primary font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-[14px]">shield</span> Realtime Feed
          </span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Primary Public Email */}
<div className="flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Primary Public Enquiries Email</label>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-0.5">
<span className="material-symbols-outlined text-[14px]">verified</span> Verified MX
              </span>
</div>
<div className="flex items-center w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface shadow-inner">
<span className="material-symbols-outlined text-[20px] text-outline mr-2">mail</span>
<input className="w-full bg-transparent border-none outline-none font-body-md text-body-md text-on-surface" type="email" value="info@definedstyle.co.zm" />
</div>
<span className="font-label-sm text-label-sm text-outline">Inbound enquiries forward to Super Admin and Executive Desks.</span>
</div>
{/* Official Phone Number */}
<div className="flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Official Voice Helpline (Switchboard)</label>
<span className="font-label-sm text-label-sm text-primary font-medium">Zambia (+260)</span>
</div>
<div className="flex items-center w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface shadow-inner">
<span className="material-symbols-outlined text-[20px] text-outline mr-2">call</span>
<input className="w-full bg-transparent border-none outline-none font-body-md text-body-md text-on-surface" placeholder="+260 XX XXX XXXX" type="text" value="+260 97 788 1234" />
</div>
<span className="font-label-sm text-label-sm text-outline">Operates 06:00 - 19:00 CAT for public event callers.</span>
</div>
{/* WhatsApp Desk Number */}
<div className="flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">WhatsApp Business Desk Link</label>
<span className="font-label-sm text-label-sm text-success font-medium">Instant Chat Direct</span>
</div>
<div className="flex items-center w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface shadow-inner">
<span className="material-symbols-outlined text-[20px] text-success mr-2">chat</span>
<input className="w-full bg-transparent border-none outline-none font-body-md text-body-md text-on-surface" placeholder="+260 96 XXX XXXX" type="text" value="+260 96 612 9000" />
</div>
<span className="font-label-sm text-label-sm text-outline">Generates automated `wa.me/` direct tap buttons across mobile site views.</span>
</div>
{/* General Public Location */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Headquarters &amp; Operating Territory</label>
<div className="flex items-center w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface shadow-inner">
<span className="material-symbols-outlined text-[20px] text-outline mr-2">pin_drop</span>
<input className="w-full bg-transparent border-none outline-none font-body-md text-body-md text-on-surface" type="text" value="Lusaka, Zambia | Serving communities nationwide." />
</div>
<span className="font-label-sm text-label-sm text-outline">Appears in footer microdata schema and legal address sections.</span>
</div>
</div>
{/* Callout Note */}
<div className="p-space-md rounded-xl bg-secondary-container text-on-secondary-fixed flex items-start gap-space-sm">
<span className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5">info</span>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm font-semibold">Zero-Code Multi-Surface Propagation</span>
<p className="font-body-sm text-body-sm opacity-90 mt-0.5">
              Changes made here immediately synchronize to the public Contact Us page, Header, Floating WhatsApp button, and Footer without modifying code or re-deploying templates.
            </p>
</div>
</div>
</section>
{/* SECTION 3: Global SEO & OpenGraph Meta */}
<section className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-lg" id="section-seo">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[24px]">search</span>
<div>
<h2 className="font-title-lg text-title-lg text-on-surface font-semibold">Global SEO &amp; Social Graph Engine</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Default fallback meta tags for search engines and rich preview cards on WhatsApp, LinkedIn &amp; Facebook.</p>
</div>
</div>
<span className="px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">Lighthouse 98/100</span>
</div>
<div className="flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Default Meta Title Template</label>
<span className="font-label-sm text-label-sm text-outline">63 / 70 optimal characters</span>
</div>
<input className="w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-highest transition-colors shadow-inner font-medium" type="text" value="Defined Style Health &amp; Fitness Zambia | Aerobics Mania &amp; Wellness" />
</div>
<div className="flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Default Meta Description</label>
<span className="font-label-sm text-label-sm text-outline">146 / 160 optimal characters</span>
</div>
<textarea className="w-full px-space-md py-space-sm rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-highest transition-colors shadow-inner resize-none" rows="3">Official platform for Defined Style Health &amp; Fitness Zambia and the Aerobics Mania movement. Mass aerobics, corporate wellness, and community running across Zambia.</textarea>
</div>
{/* Social Share Banner (OpenGraph 1200x630 Preview Card) */}
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Global OpenGraph &amp; Twitter Card Preview (1200 x 630 px)</span>
<span className="font-label-sm text-label-sm text-primary font-medium cursor-pointer hover:underline">Download Current Asset</span>
</div>
<div className="relative w-full rounded-2xl overflow-hidden bg-surface-container-highest shadow-md group">
{/* Simulated OG Image Display */}
<div className="w-full h-72 bg-cover bg-center flex flex-col justify-end p-space-lg relative" data-alt="An energetic fitness photography banner depicting a large group of Zambian athletes and wellness enthusiasts exercising outdoors at sunrise during an Aerobics Mania event in Lusaka Zambia, vibrant royal blue activewear, cinematic warm morning sunlight, modern health institution aesthetic, high-end commercial quality" style="background-image: url(&#39;https://lh3.googleusercontent.com/aida-public/AB6AXuDcD-HWz_Bm0tmyzyCKS9g6UUXuJmPI5FZBP4M5R0f0cnLNQjRZBCK5am647-BBGEdER_ITHRXvjAICx7Pah12DfwhJ3mA7d-SrW0ydJQZpNcvVp_3ZkJ_pTldhHZJSMx_JXDaYetmadW1b4Yk9NHyPPRrcwlyiButQIcdeIqD72aQJMHrU4FE8xwk5Y4PhMr4YjTPLORUKc3VIrFpuHLbSkF0dKWiRdUHiKZFEgRM&#39;)">
<div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent"></div>
<div className="relative z-10 flex flex-col gap-1 max-w-xl text-surface-container-lowest">
<div className="flex items-center gap-space-xs mb-1">
<span className="px-2 py-0.5 rounded-full bg-primary font-label-sm text-label-sm font-bold text-on-primary tracking-wide uppercase">DefinedStyle.co.zm</span>
<span className="text-label-sm opacity-80">• Lusaka Marathon 2025</span>
</div>
<h3 className="font-title-lg text-title-lg font-bold leading-tight">Defined Style Health &amp; Fitness Zambia | Aerobics Mania &amp; Wellness</h3>
<p className="font-body-sm text-body-sm opacity-90 line-clamp-2">Mass aerobics, corporate wellness consultations, and athletic endurance programs promoting active healthy lifestyles throughout Zambia.</p>
</div>
<div className="absolute top-4 right-4 z-10 flex items-center gap-space-xs">
<button className="px-space-md py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm font-semibold hover:bg-surface-container-lowest transition-all shadow-md flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">photo_camera</span>
<span>Upload 1200x630</span>
</button>
</div>
</div>
</div>
</div>
{/* Crawler Permissions Switch */}
<div className="p-space-md rounded-xl bg-surface-container-low flex items-center justify-between gap-space-md">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm font-semibold text-on-surface">Allow Search Engine Indexing (robots.txt: Index, Follow)</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">When enabled, Google, Bing, and DuckDuckGo crawl and rank all published wellness news, event registration schedules, and training packages.</span>
</div>
<label className="relative inline-flex items-center cursor-pointer shrink-0">
<input checked className="sr-only peer" type="checkbox" />
<div className="w-14 h-8 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[&#39;&#39;] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-surface-variant after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
</section>
</div>
{/* RIGHT 4-COL: Telemetry, Social Nodes & Environment Card */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* Infrastructure & Supabase Telemetry Card */}
<div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[22px]">database</span>
<span className="font-title-md text-title-md font-semibold text-on-surface">Supabase Cloud Stack</span>
</div>
<span className="px-2 py-0.5 rounded-full bg-success/10 text-success font-label-sm text-label-sm font-bold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-success"></span> Online
          </span>
</div>
<div className="flex flex-col gap-space-sm p-space-md rounded-xl bg-surface-container-low">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-outline uppercase font-semibold">PostgreSQL Engine</span>
<span className="font-label-md text-label-md font-mono text-on-surface font-medium">v15.2 (Lusaka Multi-AZ)</span>
</div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-outline uppercase font-semibold">Active Project ID</span>
<span className="font-label-md text-label-md font-mono text-primary font-bold">dsf-zambia-prod</span>
</div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-outline uppercase font-semibold">SSL Encryption</span>
<span className="font-label-sm text-label-sm text-success font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">lock</span> TLS 1.3 Strict
            </span>
</div>
</div>
{/* Storage Bucket Utilization (SVG Ring Metric) */}
<div className="flex flex-col gap-space-xs p-space-md rounded-xl bg-surface-container-low">
<div className="flex items-center justify-between">
<span className="font-title-sm text-title-sm font-semibold text-on-surface">Media Storage Bucket</span>
<span className="font-label-sm text-label-sm font-mono text-on-surface-variant">1.8 GB / 10 GB</span>
</div>
<div className="flex items-center gap-space-md my-space-xs">
<div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
<svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
{/* Track */}
<path className="text-surface-container-highest" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
{/* Active Progress (18% used) */}
<path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="18, 100" stroke-linecap="round" stroke-width="3.5"></path>
</svg>
<span className="absolute font-label-md text-label-md font-bold text-on-surface">18%</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-semibold text-on-surface">dsf-media-assets</span>
<span className="font-label-sm text-label-sm text-outline">Optimized WebP, Hero Stills &amp; Marathons Press Kits.</span>
</div>
</div>
<div className="flex items-center justify-between pt-1">
<button className="font-label-sm text-label-sm text-primary font-bold hover:underline flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[14px]">tune</span> Manage Buckets
            </button>
<span className="font-label-sm text-label-sm text-outline">8.2 GB remaining</span>
</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container flex items-center justify-between text-outline">
<span className="font-label-sm text-label-sm">GraphQL Edge Gateway</span>
<span className="font-label-sm text-label-sm text-success font-semibold">12ms Latency</span>
</div>
</div>
{/* Social Media Verified Channels Widget */}
<div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[22px]">share</span>
<span className="font-title-md text-title-md font-semibold text-on-surface">Connected Social Channels</span>
</div>
<button className="p-1 rounded-full text-primary hover:bg-surface-container-high transition-colors" title="Add another channel" type="button">
<span className="material-symbols-outlined text-[18px]">add_circle</span>
</button>
</div>
<div className="flex flex-col gap-space-sm">
{/* Facebook Node */}
<div className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center font-bold text-title-sm">f</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-semibold text-on-surface">Facebook Page</span>
<span className="font-label-sm text-label-sm text-outline">@definedstylefitness</span>
</div>
</div>
<span className="material-symbols-outlined text-success text-[18px]">verified</span>
</div>
{/* Instagram Node */}
<div className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-lg bg-tertiary text-on-tertiary flex items-center justify-center font-bold text-title-sm">ig</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-semibold text-on-surface">Instagram Account</span>
<span className="font-label-sm text-label-sm text-outline">@definedstylezm</span>
</div>
</div>
<span className="material-symbols-outlined text-success text-[18px]">verified</span>
</div>
{/* YouTube Live Events */}
<div className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-lg bg-error text-on-error flex items-center justify-center font-bold text-title-sm">yt</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-semibold text-on-surface">YouTube Broadcast</span>
<span className="font-label-sm text-label-sm text-outline">Defined Style Fitness TV</span>
</div>
</div>
<span className="material-symbols-outlined text-success text-[18px]">verified</span>
</div>
{/* TikTok Wellness Mania */}
<div className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-lg bg-inverse-surface text-inverse-on-surface flex items-center justify-center font-bold text-title-sm">tt</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-semibold text-on-surface">TikTok Aerobics</span>
<span className="font-label-sm text-label-sm text-outline">@aerobicsmaniazambia</span>
</div>
</div>
<span className="material-symbols-outlined text-success text-[18px]">verified</span>
</div>
</div>
</div>
{/* Quick Operations Diagnostic Checklist */}
<div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm">
<span className="font-title-sm text-title-sm font-semibold text-on-surface">Compliance &amp; Health Checks</span>
<div className="flex items-center gap-space-sm py-1.5">
<span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
<span className="font-body-sm text-body-sm text-on-surface">Zambian ZICTA Web Standards Compliant</span>
</div>
<div className="flex items-center gap-space-sm py-1.5">
<span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
<span className="font-body-sm text-body-sm text-on-surface">Sitemap XML Auto-Generated Daily</span>
</div>
<div className="flex items-center gap-space-sm py-1.5">
<span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
<span className="font-body-sm text-body-sm text-on-surface">HTTPS HSTS 365-Day Preload Active</span>
</div>
<div className="flex items-center gap-space-sm py-1.5">
<span className="material-symbols-outlined text-success text-[18px]">check_circle</span>
<span className="font-body-sm text-body-sm text-on-surface">Corporate Wellness SLA: 99.98%</span>
</div>
</div>
</div>
</div>
{/* Interactive State Micro-Script */}
<script>
    (function() {
      // Tab pill click interaction
      const tabs = document.querySelectorAll('.tab-pill');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => {
            t.classList.remove('bg-surface-container-lowest', 'text-primary', 'font-bold', 'shadow-sm');
            t.classList.add('text-on-surface-variant');
          });
          tab.classList.add('bg-surface-container-lowest', 'text-primary', 'font-bold', 'shadow-sm');
          tab.classList.remove('text-on-surface-variant');
        });
      });

      // Save confirmation micro-interaction
      const saveBtn = document.getElementById('save-btn');
      if (saveBtn) {
        saveBtn.addEventListener('click', () => {
          const originalHTML = saveBtn.innerHTML;
          saveBtn.innerHTML = '<span className="material-symbols-outlined text-[18px] animate-spin">refresh</span><span>Publishing to Edge...</span>';
          saveBtn.classList.add('opacity-90');
          setTimeout(() => {
            saveBtn.innerHTML = '<span className="material-symbols-outlined text-[18px]">check</span><span>Changes Synced!</span>';
            saveBtn.classList.remove('bg-primary');
            saveBtn.classList.add('bg-success');
            setTimeout(() => {
              saveBtn.innerHTML = originalHTML;
              saveBtn.classList.remove('bg-success', 'opacity-90');
              saveBtn.classList.add('bg-primary');
            }, 2500);
          }, 800);
        });
      }
    })();
  </script>
</div>
    </div>
  )
}
