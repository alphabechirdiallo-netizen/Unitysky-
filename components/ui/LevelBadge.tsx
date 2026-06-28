import { getLevelColor } from '@/lib/utils'

interface LevelBadgeProps {
  level: number
  label?: string
  badge?: string | null
  size?: 'sm' | 'md' | 'lg'
}

export function LevelBadge({ level, label, badge, size = 'md' }: LevelBadgeProps) {
  const color = getLevelColor(level)
  const sizes = {
    sm: 'text-[10px] px-1.5 py-0.5',
    md: 'text-[11.5px] px-2 py-0.5',
    lg: 'text-[13px] px-3 py-1',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold ${sizes[size]}`}
      style={{
        backgroundColor: color + '18',
        color: color,
        border: `1px solid ${color}30`
      }}
    >
      {badge && <span>{badge}</span>}
      {label || `Niveau ${level}`}
    </span>
  )
}

interface XPBarProps {
  xp: number
  currentLevelXp: number
  nextLevelXp: number | null
  pct: number | null
}

export function XPBar({ xp, currentLevelXp, nextLevelXp, pct }: XPBarProps) {
  const progress = pct ?? 0

  return (
    <div className="w-full">
      <div className="flex justify-between text-[11px] text-gray-400 mb-1">
        <span>{xp.toLocaleString('fr-FR')} XP</span>
        {nextLevelXp && <span>{nextLevelXp.toLocaleString('fr-FR')} XP</span>}
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full xp-bar"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)'
          }}
        />
      </div>
      <p className="text-[10.5px] text-gray-400 mt-0.5">{progress}% vers le prochain niveau</p>
    </div>
  )
}
