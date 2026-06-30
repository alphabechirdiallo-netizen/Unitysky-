'use client'
import { Gift, Users, Clock, Trophy, Play } from 'lucide-react'
import { formatCountdown, formatNumber } from '@/lib/utils'

export function SkyCard({ sky, onParticipate, showWinner = false, size = 'md' }: {
  sky: any; onParticipate?: (s: any) => void; showWinner?: boolean; size?: 'sm' | 'md' | 'lg'
}) {
  const skyStatus = sky.status || sky.sky_status || ''
  const isEnded = skyStatus === 'ended'
  const isActive = skyStatus === 'active'
  const participants = sky.current_participants ?? 0
  const sec = sky.seconds_remaining ?? null
  const imgH = size === 'sm' ? 'h-28' : size === 'lg' ? 'h-52' : 'h-40'

  return (
    <div
      className="us-event-card"
      onClick={() => isActive && onParticipate?.(sky)}
      style={{ background: 'linear-gradient(180deg,rgba(61,32,0,0.9),rgba(26,10,0,0.95))', border: '1px solid rgba(232,130,26,0.15)' }}
    >
      {/* Image */}
      <div className={`relative ${imgH} overflow-hidden`}>
        {sky.cover_image_url
          ? <img src={sky.cover_image_url} alt={sky.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          : <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#3D2000,#2D1500)' }}>
              <Gift size={36} style={{ color: 'rgba(232,130,26,0.4)' }} />
            </div>
        }
        {/* Overlay gradient bottom */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 40%,rgba(26,10,0,0.8) 100%)' }} />

        {/* Badges top */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5 flex-wrap">
          {isActive && <span className="us-badge us-badge-orange">🔥 EN COURS</span>}
          {isEnded && <span className="us-badge" style={{ background: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>TERMINÉ</span>}
          {sky.is_featured && <span className="us-badge us-badge-gold">⭐ VEDETTE</span>}
        </div>

        {/* Video badge */}
        {isEnded && sky.winner_video_url && (
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold text-white"
            style={{ background: 'rgba(232,70,70,0.85)', backdropFilter: 'blur(8px)' }}>
            <Play size={10} fill="white" /> Vidéo
          </div>
        )}

        {/* Countdown bottom overlay */}
        {isActive && sec != null && (
          <div className="absolute bottom-2.5 left-2.5">
            <div className="us-countdown text-[11px]">
              <Clock size={11} /> {formatCountdown(sec)}
            </div>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-3.5">
        <h3 className="font-bold text-[14px] leading-tight mb-2 line-clamp-2" style={{ color: 'var(--us-text)' }}>
          {sky.title}
        </h3>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-[11.5px]" style={{ color: 'var(--us-text3)' }}>
            <Users size={12} style={{ color: 'var(--us-orange)' }} />
            <span>{formatNumber(participants)} participants</span>
          </div>
          {sky.reward_value && (
            <span className="text-[12px] font-bold" style={{ color: 'var(--us-gold)' }}>
              {sky.reward_value >= 1000 ? `${(sky.reward_value / 1000).toFixed(1)}K€` : `${sky.reward_value}€`}
            </span>
          )}
        </div>

        {/* Gagnant si terminé */}
        {isEnded && sky.winner_username && showWinner && (
          <div className="flex items-center gap-2 mb-2.5 p-2 rounded-xl" style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.2)' }}>
            <Trophy size={14} style={{ color: 'var(--us-gold)', flexShrink: 0 }} />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold" style={{ color: 'var(--us-gold)' }}>Gagnant</p>
              <p className="text-[12px] font-bold truncate" style={{ color: 'var(--us-text)' }}>{sky.winner_username}</p>
            </div>
            {sky.winner_avatar_url && (
              <img src={sky.winner_avatar_url} alt="" className="w-7 h-7 rounded-full ml-auto object-cover flex-shrink-0"
                style={{ border: '1.5px solid rgba(245,200,66,0.5)' }} />
            )}
          </div>
        )}

        {/* CTA */}
        {isActive && onParticipate && (
          <button
            onClick={e => { e.stopPropagation(); onParticipate(sky) }}
            className="btn-us w-full text-[13.5px] py-2.5"
            style={{ borderRadius: '12px' }}
          >
            <Gift size={14} className="inline mr-1.5" /> Participer maintenant
          </button>
        )}
      </div>
    </div>
  )
}
