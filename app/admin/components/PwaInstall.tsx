'use client'
import { useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function PwaInstall() {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)
  const [isIos, setIsIos] = useState(false)
  const [showIosHint, setShowIosHint] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }

    // Check if already installed (standalone mode)
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalled(true)
      return
    }

    // Detect iOS
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !(window as Window & { MSStream?: unknown }).MSStream
    setIsIos(ios)

    // Android / Chrome install prompt
    const handler = (e: Event) => {
      e.preventDefault()
      setPrompt(e as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', handler)
    window.addEventListener('appinstalled', () => setInstalled(true))
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const install = async () => {
    if (!prompt) return
    const saved = prompt
    setPrompt(null) // hide our banner before native dialog appears
    await saved.prompt()
    const { outcome } = await saved.userChoice
    if (outcome === 'accepted') setInstalled(true)
  }

  if (installed || dismissed) return null

  // Android: show install button when prompt is available
  if (prompt) {
    return (
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-primary text-on-primary shadow-2xl max-w-sm w-[calc(100%-2rem)]">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[22px]">install_mobile</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-label-lg text-label-lg font-semibold leading-tight">Install DSF Admin</p>
          <p className="font-body-sm text-body-sm opacity-80 leading-tight">Add to home screen for quick access</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={install} className="h-9 px-4 rounded-full bg-white text-primary font-label-md font-semibold text-label-md hover:bg-white/90 transition-colors">
            Install
          </button>
          <button onClick={() => setDismissed(true)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>
    )
  }

  // iOS: show hint banner
  if (isIos && !showIosHint) {
    return (
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-2xl max-w-sm w-[calc(100%-2rem)]">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[22px] text-primary">ios_share</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-label-lg text-label-lg font-semibold text-on-surface leading-tight">Install on iPhone</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">Tap the share icon → Add to Home Screen</p>
        </div>
        <button onClick={() => setDismissed(true)} className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-surface-container-highest transition-colors shrink-0">
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant">close</span>
        </button>
      </div>
    )
  }

  return null
}
