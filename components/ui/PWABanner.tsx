'use client'
import { useEffect, useState } from 'react'
import { X, Download, Smartphone } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function PWABanner() {
  const [show, setShow] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    // Don't show if already installed as PWA
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalled(true)
      return
    }

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', handler)

    // Register SW
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }

    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  useEffect(() => {
    if (installed) return
    // Show after 3s, then every 60s
    const show1 = setTimeout(() => setShow(true), 3000)
    const interval = setInterval(() => setShow(true), 60000)
    return () => { clearTimeout(show1); clearInterval(interval) }
  }, [installed])

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') setInstalled(true)
      setDeferredPrompt(null)
    }
    setShow(false)
  }

  if (!show || installed) return null

  return (
    <div className="pwa-banner" role="banner">
      <div className="w-10 h-10 rounded-2xl overflow-hidden flex-shrink-0 border border-orange-500/30">
        <img src="/images/mascot-monster.jpeg" alt="UnitySky" className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-[13.5px]" style={{ color: 'var(--us-text)' }}>
          Installer UnitySky
        </p>
        <p className="text-[11.5px]" style={{ color: 'var(--us-text3)' }}>
          Accède à tes cadeaux en un tap
        </p>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={handleInstall}
          className="btn-us text-[12.5px] px-3 py-2 flex items-center gap-1.5"
          style={{ borderRadius: '10px', padding: '8px 14px', fontSize: '12.5px' }}
        >
          <Download className="w-3.5 h-3.5" />
          Installer
        </button>
        <button
          onClick={() => setShow(false)}
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--us-text3)' }}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
