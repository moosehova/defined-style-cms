export const dynamic = 'force-dynamic'

export default function ContactEnquiriesPage() {
  return (
    <div className="flex flex-col w-full pb-6">
<div className="flex flex-col w-full gap-space-lg">
{/* Top Bar / Breadcrumbs & Context Header */}
<div className="flex flex-col gap-space-sm">
<nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
<span>CMS Portal</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span>Interactions &amp; Logs</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-primary font-semibold">Enquiries Inbox</span>
</nav>
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div className="flex flex-col">
<h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
          Enquiries &amp; Community Interactions Desk
        </h1>
<p className="font-body-md text-body-md text-on-surface-variant">
          Centralised communications funnel across Zambian athletic programmes, corporate wellness contracts, and community leads.
        </p>
</div>
<div className="flex items-center gap-space-sm flex-wrap">
<button className="flex items-center gap-space-xs h-10 px-space-md rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">download</span>
<span>Export Inquiries (CSV)</span>
</button>
<button className="flex items-center gap-space-xs h-10 px-space-md rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">filter_list</span>
<span>Filter by Status</span>
</button>
<button className="flex items-center gap-space-xs h-10 px-space-md rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-95 transition-opacity shadow-sm">
<span className="material-symbols-outlined text-[18px]">done_all</span>
<span>Mark All Read</span>
</button>
</div>
</div>
</div>
{/* Primary Navigation Tabs with Live Counts */}
<div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs">
<button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm whitespace-nowrap">
<span className="material-symbols-outlined text-[18px]">mark_email_unread</span>
<span>Contact Enquiries</span>
<span className="px-space-xs py-[2px] rounded-full bg-surface-container-lowest text-primary text-label-sm font-bold ml-space-xs">12 Unread</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors whitespace-nowrap">
<span className="material-symbols-outlined text-[18px]">handshake</span>
<span>Partnership Proposals</span>
<span className="px-space-xs py-[2px] rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-semibold ml-space-xs">5 Pending</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors whitespace-nowrap">
<span className="material-symbols-outlined text-[18px]">corporate_fare</span>
<span>Corporate Wellness Requests</span>
<span className="px-space-xs py-[2px] rounded-full bg-surface-container-high text-on-surface-variant text-label-sm font-semibold ml-space-xs">7</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-surface-container text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-high transition-colors whitespace-nowrap">
<span className="material-symbols-outlined text-[18px]">archive</span>
<span>Archived</span>
</button>
</div>
{/* Master/Detail Split Workspace */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
{/* LEFT COLUMN: Inbox Listing (5 Cols) */}
<div className="lg:col-span-5 flex flex-col gap-space-md">
{/* Search & Quick Status Filters */}
<div className="flex flex-col gap-space-sm p-space-md rounded-xl bg-surface-container-low shadow-sm">
<div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-surface-container-highest text-on-surface">
<span className="material-symbols-outlined text-[18px] text-outline">search</span>
<input className="w-full bg-transparent border-none outline-none font-body-sm text-body-sm text-on-surface placeholder:text-outline" placeholder="Search sender, company, keyword..." type="text" />
</div>
<div className="flex items-center gap-space-xs overflow-x-auto pt-space-xs">
<button className="px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">All (28)</button>
<button className="px-space-md py-space-xs rounded-lg bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            Unread (12)
          </button>
<button className="px-space-md py-space-xs rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-high">In Discussion</button>
<button className="px-space-md py-space-xs rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-high">Resolved</button>
</div>
</div>
{/* Feed / Card Stack */}
<div className="flex flex-col gap-space-sm" id="inboxCardStack">
{/* CARD 1 (Active/Selected) */}
<article className="p-space-md rounded-xl bg-surface-container-high shadow-md flex flex-col gap-space-sm cursor-pointer relative overflow-hidden transition-all duration-200">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
<div className="flex items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs">
<span className="px-space-xs py-[2px] rounded bg-error-container text-on-error-container font-label-sm text-label-sm font-bold uppercase tracking-wider">New</span>
<span className="font-label-sm text-label-sm text-outline">10m ago</span>
</div>
<div className="flex items-center gap-1 text-primary">
<span className="material-symbols-outlined text-[16px]">corporate_fare</span>
<span className="font-label-sm text-label-sm font-semibold">Corporate</span>
</div>
</div>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface font-bold leading-snug">Kabwe Mining Corp</h2>
<p className="font-label-md text-label-md text-on-surface-variant">Mwamba Banda • HR Director</p>
</div>
<p className="font-body-sm text-body-sm text-on-surface line-clamp-2">
            Inquiry regarding a tailored 3-month executive cardio, physical screening, and weekly mass aerobics package for 250 mining &amp; corporate staff members across Kabwe and Lusaka HQ.
          </p>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-success">chat</span>
<span className="font-label-sm text-label-sm">WhatsApp Priority</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-warning"></span>
<span className="font-label-sm text-label-sm text-on-surface-variant">Assigned: Makungo M.</span>
</div>
</div>
</article>
{/* CARD 2 */}
<article className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container shadow-sm flex flex-col gap-space-sm cursor-pointer transition-all duration-200">
<div className="flex items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs">
<span className="px-space-xs py-[2px] rounded bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold uppercase tracking-wider">In Review</span>
<span className="font-label-sm text-label-sm text-outline">1h ago</span>
</div>
<div className="flex items-center gap-1 text-secondary">
<span className="material-symbols-outlined text-[16px]">fitness_center</span>
<span className="font-label-sm text-label-sm font-semibold">Aerobics</span>
</div>
</div>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface font-medium leading-snug">Chileshe Bwalya</h2>
<p className="font-label-md text-label-md text-on-surface-variant">Individual Participant • Lusaka</p>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
            Looking for squad discount passes for Aerobics Mania Season 7 and confirmation of dietary masterclass schedule at Defined Style Arena.
          </p>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-space-xs text-outline">
<span className="material-symbols-outlined text-[16px]">mail</span>
<span className="font-label-sm text-label-sm">Email Only</span>
</div>
<span className="font-label-sm text-label-sm text-outline">Unassigned</span>
</div>
</article>
{/* CARD 3 */}
<article className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container shadow-sm flex flex-col gap-space-sm cursor-pointer transition-all duration-200">
<div className="flex items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs">
<span className="px-space-xs py-[2px] rounded bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm font-bold uppercase tracking-wider">Replied</span>
<span className="font-label-sm text-label-sm text-outline">Yesterday</span>
</div>
<div className="flex items-center gap-1 text-tertiary">
<span className="material-symbols-outlined text-[16px]">directions_run</span>
<span className="font-label-sm text-label-sm font-semibold">Marathon</span>
</div>
</div>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface font-medium leading-snug">Zambia Breweries Ltd</h2>
<p className="font-label-md text-label-md text-on-surface-variant">Brand Engagement Team</p>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
            Proposal to supply hydration stations and isotonic beverages for the upcoming Lusaka City Half-Marathon along Great East Road.
          </p>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-primary">mark_chat_read</span>
<span className="font-label-sm text-label-sm">Follow-up: Friday</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">Makungo M.</span>
</div>
</article>
{/* CARD 4 */}
<article className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container shadow-sm flex flex-col gap-space-sm cursor-pointer opacity-85 transition-all duration-200">
<div className="flex items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs">
<span className="px-space-xs py-[2px] rounded bg-surface-container text-outline font-label-sm text-label-sm font-bold uppercase tracking-wider">Resolved</span>
<span className="font-label-sm text-label-sm text-outline">2 days ago</span>
</div>
<div className="flex items-center gap-1 text-outline">
<span className="material-symbols-outlined text-[16px]">sports_gymnastics</span>
<span className="font-label-sm text-label-sm font-semibold">School Outreach</span>
</div>
</div>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface font-medium leading-snug">Lusaka Int. Community School</h2>
<p className="font-label-md text-label-md text-on-surface-variant">Head of Physical Education</p>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
            Requesting a licensed aerobics and mobility coach for the Grade 10-12 Sports Wellness Day. Booking confirmed for next month.
          </p>
<div className="flex items-center justify-between pt-space-xs">
<div className="flex items-center gap-space-xs text-success">
<span className="material-symbols-outlined text-[16px]">check_circle</span>
<span className="font-label-sm text-label-sm">Contract Signed</span>
</div>
<span className="font-label-sm text-label-sm text-outline">Archived to CRM</span>
</div>
</article>
</div>
</div>
{/* RIGHT COLUMN: Detailed Inquiry Inspector & Response Console (7 Cols) */}
<div className="lg:col-span-7 flex flex-col gap-space-md">
{/* Profile & Origin Card */}
<section className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
{/* Header row */}
<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-14 h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold flex-shrink-0">
              MB
            </div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs flex-wrap">
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight">Mwamba Banda</h2>
<span className="px-space-xs py-[2px] rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">Client Verified</span>
</div>
<p className="font-title-sm text-title-sm text-on-surface font-medium">Human Resources &amp; Personnel Director</p>
<p className="font-label-md text-label-md text-on-surface-variant">Kabwe Mining Corporation PLC (Zambia)</p>
</div>
</div>
<div className="flex flex-col sm:items-end gap-space-xs">
<span className="px-space-sm py-space-xs rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold text-center">
              Corporate Wellness &amp; Executive Health
            </span>
<span className="font-label-sm text-label-sm text-outline">Via Defined Style Portal • 09:42 CAT</span>
</div>
</div>
{/* Contact Badges / Quick Connectors */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm p-space-md rounded-xl bg-surface-container">
<div className="flex flex-col gap-[2px]">
<span className="font-label-sm text-label-sm text-outline">Direct Email</span>
<a className="font-body-sm text-body-sm text-primary hover:underline font-semibold flex items-center gap-1 truncate" href="mailto:m.banda@kabwecorp.zm">
<span className="material-symbols-outlined text-[16px]">mail</span>
              m.banda@kabwecorp.zm
            </a>
</div>
<div className="flex flex-col gap-[2px]">
<span className="font-label-sm text-label-sm text-outline">Phone / WhatsApp</span>
<a className="font-body-sm text-body-sm text-on-surface hover:text-primary font-semibold flex items-center gap-1" href="tel:+260977123456">
<span className="material-symbols-outlined text-[16px] text-success">call</span>
              +260 977 123 456
            </a>
</div>
<div className="flex flex-col gap-[2px]">
<span className="font-label-sm text-label-sm text-outline">Preferred Response</span>
<div className="flex items-center gap-1 font-body-sm text-body-sm text-on-surface font-medium">
<span className="material-symbols-outlined text-[16px] text-primary">schedule_send</span>
              WhatsApp &amp; Email
            </div>
</div>
</div>
{/* Message Content Pane */}
<div className="flex flex-col gap-space-sm bg-surface p-space-md rounded-xl">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Message Submission</span>
<span className="font-label-sm text-label-sm text-outline">IP: 41.223.118.42 (Lusaka Hub)</span>
</div>
<div className="font-body-md text-body-md text-on-surface leading-relaxed flex flex-col gap-space-sm">
<p>
              &#34;Dear Defined Style Zambia Management,
            </p>
<p>
              Following the success of your corporate activation at the Lusaka Fitness Expo, Kabwe Mining Corporation would like to formalise a 3-month comprehensive fitness and executive vitality program. Our workforce comprises approximately 250 personnel split between our mining operational base in Kabwe and our central headquarters on Thabo Mbeki Road in Lusaka.
            </p>
<p>
              We are specifically seeking:
            </p>
<ul className="list-disc pl-space-lg flex flex-col gap-1 text-on-surface-variant font-body-sm text-body-sm">
<li>Bi-weekly high-energy Aerobics Mania sessions for our shifts on Friday afternoons.</li>
<li>Baseline metabolic, BMI, and cardiovascular screenings conducted by certified sports physiologists.</li>
<li>Digital nutrition counseling and workout tracking dashboards for our remote staff members.</li>
</ul>
<p>
              Could you kindly furnish us with your enterprise tariff schedule, instructor availability for Q3, and standard compliance documentation for corporate supplier onboarding?
            </p>
<p>
              Best regards,<br />
<strong>Mwamba Banda</strong><br />
              Director of Human Resources &amp; Staff Wellness
            </p>
</div>
</div>
{/* Corporate Profile Location Visualization Card */}
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">Corporate Facility Location</span>
<div className="w-full h-32 rounded-xl bg-surface-container-highest overflow-hidden relative shadow-inner flex items-end p-space-sm" data-location="Kabwe, Zambia" style>
<div className="relative z-10 bg-surface/90 backdrop-blur-md px-space-md py-space-xs rounded-lg flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-primary">pin_drop</span>
<span className="font-label-sm text-label-sm text-on-surface font-semibold">Central Operations Hub • Kabwe Industrial Area</span>
</div>
</div>
</div>
</section>
{/* Activity & Internal Team Note History */}
<section className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<h3 className="font-title-md text-title-md text-on-surface font-bold flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[20px] text-primary">forum</span>
<span>Internal Notes &amp; Activity Log</span>
</h3>
<span className="font-label-sm text-label-sm text-outline">Only visible to Portal Administrators</span>
</div>
{/* Thread List */}
<div className="flex flex-col gap-space-sm">
<div className="flex items-start gap-space-sm p-space-md rounded-xl bg-surface-container">
<div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md text-label-md font-bold flex-shrink-0">
              MM
            </div>
<div className="flex flex-col gap-1 flex-1">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface font-semibold">Makungo Muyembe (Super Admin)</span>
<span className="font-label-sm text-label-sm text-outline">8m ago</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface">
                Sent initial rate overview and 2025 Corporate Fitness Prospectus via WhatsApp to Mr. Banda. Awaiting formal procurement team feedback before scheduling a venue inspection in Kabwe.
              </p>
<div className="flex items-center gap-space-sm pt-space-xs">
<span className="px-space-xs py-[1px] rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">PDF Sent: 4.8MB</span>
<span className="px-space-xs py-[1px] rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">Channel: WhatsApp API</span>
</div>
</div>
</div>
</div>
{/* Add Note Input Group */}
<div className="flex flex-col gap-space-xs pt-space-xs">
<div className="flex items-center gap-space-sm">
<input className="flex-1 bg-surface-container-highest px-space-md py-space-sm rounded-xl font-body-sm text-body-sm text-on-surface placeholder:text-outline outline-none focus:ring-2 focus:ring-primary/20" placeholder="Add an internal note or task assignment for team members..." type="text" />
<button className="h-10 px-space-md rounded-xl bg-secondary-container text-on-secondary-fixed font-label-lg text-label-lg hover:bg-surface-container-high transition-colors font-semibold flex items-center gap-space-xs shadow-sm">
<span className="material-symbols-outlined text-[18px]">add_comment</span>
<span>Post Note</span>
</button>
</div>
</div>
</section>
{/* Quick Response & Workflow Console */}
<section className="p-space-lg rounded-xl bg-surface-container shadow-md flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<h3 className="font-title-md text-title-md text-on-surface font-bold flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[20px] text-primary">bolt</span>
<span>Response &amp; Disposition Console</span>
</h3>
<span className="font-label-sm text-label-sm text-success font-medium flex items-center gap-1">
<span className="w-2 h-2 rounded-full bg-success"></span>
            Ready for dispatch
          </span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
{/* Status Selector */}
<div className="flex flex-col gap-space-xs">
<label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Update Inquiry Status</label>
<div className="relative">
<select className="w-full h-11 px-space-md rounded-xl bg-surface-container-highest text-on-surface font-body-sm text-body-sm outline-none appearance-none cursor-pointer">
<option selected value="new">Status: New (Pending Action)</option>
<option value="in_review">Status: In Review</option>
<option value="in_discussion">Status: In Discussion</option>
<option value="completed">Status: Completed / Converted</option>
<option value="archived">Status: Archived</option>
</select>
<span className="material-symbols-outlined text-outline absolute right-3 top-3 pointer-events-none text-[18px]">expand_more</span>
</div>
</div>
{/* Assignment Selector */}
<div className="flex flex-col gap-space-xs">
<label className="font-label-sm text-label-sm text-on-surface-variant font-medium">Assigned Officer</label>
<div className="relative">
<select className="w-full h-11 px-space-md rounded-xl bg-surface-container-highest text-on-surface font-body-sm text-body-sm outline-none appearance-none cursor-pointer">
<option selected value="makungo">Makungo Muyembe (Super Admin)</option>
<option value="mutale">Mutale Chilufya (Events Manager)</option>
<option value="kondwani">Kondwani Zulu (Corporate Sales)</option>
<option value="unassigned">Unassigned</option>
</select>
<span className="material-symbols-outlined text-outline absolute right-3 top-3 pointer-events-none text-[18px]">expand_more</span>
</div>
</div>
</div>
{/* Dispatch Actions */}
<div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
<div className="flex items-center gap-space-sm w-full sm:w-auto">
<a className="flex-1 sm:flex-initial flex items-center justify-center gap-space-xs h-11 px-space-lg rounded-full bg-success text-on-primary font-label-lg text-label-lg font-semibold hover:opacity-95 transition-opacity shadow-sm" href="https://wa.me/260977123456" target="_blank">
<span className="material-symbols-outlined text-[18px]">chat</span>
<span>Open WhatsApp Chat</span>
</a>
<button className="flex-1 sm:flex-initial flex items-center justify-center gap-space-xs h-11 px-space-lg rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold hover:opacity-95 transition-opacity shadow-sm">
<span className="material-symbols-outlined text-[18px]">reply</span>
<span>Reply via Email</span>
</button>
</div>
<div className="flex items-center gap-space-xs self-end sm:self-auto">
<button className="p-space-sm rounded-full bg-surface-container-high text-on-surface-variant hover:text-error hover:bg-error-container transition-colors" title="Mark as Spam / Junk">
<span className="material-symbols-outlined text-[20px]">delete_sweep</span>
</button>
<button className="p-space-sm rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors" title="Print Dossier">
<span className="material-symbols-outlined text-[20px]">print</span>
</button>
</div>
</div>
</section>
</div>
</div>
</div>
<script>
  // Simple interactive card selection simulation for CMS operator feel
  document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('#inboxCardStack article');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => {
          c.classList.remove('bg-surface-container-high', 'shadow-md');
          c.classList.add('bg-surface-container-low', 'shadow-sm');
          const bar = c.querySelector('.absolute.left-0');
          if (bar) bar.remove();
        });

        card.classList.remove('bg-surface-container-low');
        card.classList.add('bg-surface-container-high', 'shadow-md');
        
        // Add active accent bar if missing
        if (!card.querySelector('.absolute.left-0')) {
          const accent = document.createElement('div');
          accent.className = 'absolute left-0 top-0 bottom-0 w-1.5 bg-primary';
          card.prepend(accent);
        }
      });
    });
  });
</script>
    </div>
  )
}
