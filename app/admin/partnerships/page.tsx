export default function Page() {
  return (
    <div className="flex flex-col gap-space-lg">
      <div className="flex flex-col gap-space-xs">
        <span className="text-label-sm font-label-sm uppercase tracking-wider text-primary font-bold">Defined Style CMS</span>
        <h1 className="text-headline-lg font-headline-lg text-on-surface font-semibold tracking-tight">Partnership Enquiries</h1>
        <p className="text-body-md font-body-md text-on-surface-variant">This section is coming soon.</p>
      </div>
      <div className="rounded-xl bg-surface-container-low p-space-xl flex flex-col items-center text-center gap-space-md shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-primary-fixed flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-[32px]">contact_page</span>
        </div>
        <div className="max-w-md flex flex-col gap-2">
          <h3 className="text-headline-sm font-headline-sm font-bold text-on-surface">Partnership Enquiries — Coming Soon</h3>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">This management section is being configured. Check back soon.</p>
        </div>
      </div>
    </div>
  )
}
