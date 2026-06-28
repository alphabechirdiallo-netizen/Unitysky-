import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCountdown(seconds: number | null): string {
  if (seconds == null || seconds <= 0) return 'Terminé'
  const d = Math.floor(seconds / 86400)
  const h = Math.floor((seconds % 86400) / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (d > 0) return `${d}j ${h}h`
  if (h > 0) return `${h}h ${m}m`
  return `${m}m ${s}s`
}

export function formatPresence(lastSeen: string | null): { label: string; color: string } {
  if (!lastSeen) return { label: 'Hors ligne', color: 'text-gray-400' }
  const diff = Date.now() - new Date(lastSeen).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 5) return { label: 'En ligne', color: 'text-emerald-500' }
  if (minutes < 60) return { label: `Il y a ${minutes} min`, color: 'text-amber-500' }
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return { label: `Il y a ${hours}h`, color: 'text-amber-400' }
  const days = Math.floor(hours / 24)
  return { label: `Il y a ${days}j`, color: 'text-gray-400' }
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(n)
}

export function getRewardTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    cash: 'banknote', subscription: 'refresh-cw', product: 'package',
    voucher: 'tag', experience: 'star', other: 'gift'
  }
  return icons[type] || 'gift'
}

export function getLevelColor(level: number): string {
  if (level >= 25) return '#A855F7'
  if (level >= 20) return '#EF4444'
  if (level >= 15) return '#EC4899'
  if (level >= 12) return '#8B5CF6'
  if (level >= 9) return '#F59E0B'
  if (level >= 6) return '#34D399'
  if (level >= 3) return '#60A5FA'
  return '#9CA3AF'
}
