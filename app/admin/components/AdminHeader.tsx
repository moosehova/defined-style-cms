'use client'
export default function AdminHeader({ onMobileMenuToggle }: { onMobileMenuToggle?: () => void }) {
  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-4 lg:px-6">
      {/* Left: logo (mobile only) + search (desktop only) */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <span className="lg:hidden font-semibold text-on-surface text-[15px] tracking-tight leading-tight flex-shrink-0">
          Defined Style<br /><span className="text-primary text-[11px] font-bold uppercase tracking-widest">Admin Portal</span>
        </span>
        <div className="hidden lg:flex items-center w-full max-w-md px-4 py-1.5 rounded-full bg-surface-container-highest text-on-surface-variant gap-2">
          <span className="material-symbols-outlined text-[20px] text-outline flex-shrink-0">search</span>
          <input
            className="w-full bg-transparent border-none outline-none text-body-sm font-body-sm text-on-surface placeholder:text-outline"
            placeholder="Search portal, members, events..."
            type="text"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
        <a
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed hover:bg-surface-container-high transition-colors text-label-sm font-label-sm font-semibold"
          href="https://definedstylefitness.com"
          target="_blank"
          rel="noreferrer"
        >
          <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          <span>View Live Site</span>
        </a>
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden flex-shrink-0 p-2 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[20px]">menu</span>
        </button>
        <button
          aria-label="Notifications"
          className="relative p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">notifications</span>
        </button>
        <div className="hidden sm:flex items-center gap-2 pl-2">
          <div className="flex flex-col text-right">
            <span className="text-label-md font-label-md text-on-surface font-semibold leading-tight">Makungo</span>
            <span className="text-label-sm font-label-sm text-on-surface-variant leading-tight">Super Admin</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  )
}
