'use client'
export default function AdminHeader() {
  return (
    <header className="fixed top-0 left-72 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-space-lg">
      {/* Search */}
      <div className="flex items-center gap-space-md flex-1 max-w-md">
        <div className="flex items-center w-full px-space-md py-space-xs rounded-full bg-surface-container-highest text-on-surface-variant gap-space-sm">
          <span className="material-symbols-outlined text-[20px] text-outline">search</span>
          <input
            className="w-full bg-transparent border-none outline-none text-body-sm font-body-sm text-on-surface placeholder:text-outline"
            placeholder="Search portal, members, events..."
            type="text"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-space-md">
        <a
          className="flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-container-high transition-colors text-label-sm font-label-sm font-semibold"
          href="https://definedstylefitness.com"
          target="_blank"
          rel="noreferrer"
        >
          <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          <span>View Live Site</span>
        </a>
        <button
          aria-label="Notifications"
          className="relative p-space-xs rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">notifications</span>
        </button>
        <div className="flex items-center gap-space-sm pl-space-sm">
          <div className="flex flex-col text-right">
            <span className="text-label-md font-label-md text-on-surface font-semibold leading-tight">Makungo Muyembe</span>
            <span className="text-label-sm font-label-sm text-on-surface-variant leading-tight">Super Admin</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  )
}
