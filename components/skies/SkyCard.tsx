'use client'
import { Gift, Users, Clock, Trophy } from 'lucide-react'
import { formatCountdown, formatNumber, cn } from '@/lib/utils'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function SkyCard({ sky, onParticipate, showWinner = false }: { sky: any; onParticipate?: (s: any) => void; showWinner?: boolean }) {
  const skyStatus = sky.status || sky.sky_status || ''
  const isEnded = skyStatus === 'ended'
  const isActive = skyStatus === 'active'
  const participants = sky.current_participants ?? 0
  const secondsRemaining = sky.seconds_remaining ?? null

  return (
    <div className={cn(
      'bg-white rounded-2xl overflow-hidden border border-gray-100 cursor-pointer group',
      'transition-all duration-300 hover:-translate-y-1',
      'hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)] hover:border-violet-200'
    )}>
      <div className="relative h-36 overflow-hidden">
        {sky.cover_image_url ? (
          <img src={sky.cover_image_url} alt={sky.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-violet-100 to-pink-100 flex items-center justify-center">
            <Gift className="w-12 h-12 text-violet-300" />
          </div>
        )}
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {isActive && <span className="bg-gradient-to-r from-violet-600 to-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">EN COURS</span>}
          {isEnded && <span className="bg-gray-800 text-white text-[10px] font-bold px-2 py-1 rounded-full">TERMINÉ</span>}
          {sky.is_featured && <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">⭐ VEDETTE</span>}
        </div>
        {isEnded && sky.winner_video_url && (
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" /> Vidéo
          </div>
        )}
      </div>

      <div className="p-3.5">
        <h3 className="font-bold text-gray-900 text-[13.5px] leading-tight mb-2 line-clamp-2">{sky.title}</h3>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-gray-500 text-[11.5px]">
            <Clock className="w-3.5 h-3.5 text-violet-500" />
            <span>{isActive ? `Tirage dans ${formatCountdown(secondsRemaining)}` : 'Terminé'}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-[11px]">
            <Users className="w-3 h-3 text-pink-500" />
            <span>{formatNumber(participants)}</span>
          </div>
        </div>

        {isEnded && sky.winner_username && showWinner && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl p-2 mb-2">
            <Trophy className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-amber-600 font-semibold">Gagnant</p>
              <p className="text-[12px] font-bold text-amber-800">{sky.winner_username}</p>
            </div>
            {sky.winner_avatar_url && (
              <img src={sky.winner_avatar_url} alt="" className="w-7 h-7 rounded-full ml-auto border-2 border-amber-300 object-cover" />
            )}
          </div>
        )}

        {isActive && onParticipate && (
          <button onClick={(e) => { e.stopPropagation(); onParticipate(sky) }}
            className="w-full btn-grad py-2 rounded-xl text-[13px] font-bold mt-1 flex items-center justify-center gap-1.5">
            <Gift className="w-3.5 h-3.5" /> Participer
          </button>
        )}
      </div>
    </div>
  )
}
