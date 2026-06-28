'use client'
import { Trophy } from 'lucide-react'
import { useParticipants } from '@/hooks/useParticipants'
import { useAuth } from '@/hooks/useAuth'
import { LevelBadge } from '@/components/ui/LevelBadge'
import { formatPresence, formatNumber } from '@/lib/utils'
import { Confetti } from '@/components/ui/Confetti'

export default function ClassementsPage() {
  const { participants, loading } = useParticipants()
  const { profile } = useAuth()

  return (
    <div className="page-enter p-6">
      {/* Header */}
      <div className="relative rounded-2xl overflow-hidden mb-7 p-8"
        style={{ background: 'linear-gradient(135deg,#1a1a2e,#0f3460)' }}>
        <Confetti count={18} />
        <div className="relative z-10">
          <Trophy className="w-8 h-8 text-amber-400 mb-2" />
          <h1 className="text-[26px] font-black text-white mb-1">Classements</h1>
          <p className="text-white/50 text-[14px]">Les plus grands champions de la communauté UnitySky.</p>
        </div>
      </div>

      {/* Top 3 podium */}
      {!loading && participants.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-7 max-w-lg mx-auto">
          {[participants[1], participants[0], participants[2]].map((p, i) => {
            const pos = i === 0 ? 2 : i === 1 ? 1 : 3
            const heights = ['h-24', 'h-32', 'h-20']
            const medals = ['🥈', '🥇', '🥉']
            return (
              <div key={p.id} className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-2 overflow-hidden border-2 border-white shadow-lg">
                  {p.avatar_url
                    ? <img src={p.avatar_url} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold">
                        {(p.username || 'U')[0].toUpperCase()}
                      </div>
                  }
                </div>
                <p className="text-[12px] font-bold text-gray-800 truncate">{p.username}</p>
                <p className="text-[10px] text-gray-400 mb-1">Niveau {p.level}</p>
                <div className={`${heights[i]} rounded-t-xl flex items-end justify-center pb-2 text-[22px]`}
                  style={{ background: i === 1 ? 'linear-gradient(135deg,#F59E0B,#EF4444)' : i === 0 ? 'linear-gradient(135deg,#9CA3AF,#6B7280)' : 'linear-gradient(135deg,#CD7C2F,#92400E)' }}>
                  {medals[i]}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Full table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-[50px_1fr_100px_110px_140px] px-5 py-3 bg-gray-50 border-b border-gray-100">
          {['#', 'Participant', 'Niveau', 'Participations', 'Dernière activité'].map(h => (
            <span key={h} className="text-[11.5px] font-semibold text-gray-400 uppercase tracking-wider">{h}</span>
          ))}
        </div>

        {loading ? (
          [...Array(8)].map((_, i) => (
            <div key={i} className="grid grid-cols-[50px_1fr_100px_110px_140px] px-5 py-4 border-b border-gray-50 animate-pulse">
              <div className="h-4 bg-gray-100 rounded w-6" />
              <div className="flex gap-3 items-center"><div className="w-9 h-9 bg-gray-100 rounded-full" /><div className="h-4 bg-gray-100 rounded w-24" /></div>
              <div className="h-4 bg-gray-100 rounded w-16" />
              <div className="h-4 bg-gray-100 rounded w-10" />
              <div className="h-4 bg-gray-100 rounded w-20" />
            </div>
          ))
        ) : (
          participants.map((p, i) => {
            const isMe = p.id === profile?.id
            const presence = formatPresence(p.last_seen_at)
            return (
              <div key={p.id}
                className={`grid grid-cols-[50px_1fr_100px_110px_140px] px-5 py-3.5 border-b border-gray-50 hover:bg-violet-50/30 transition-colors items-center ${isMe ? 'bg-violet-50/60' : ''}`}>
                <span className={`text-[14px] font-bold ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-amber-700' : 'text-gray-500'}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </span>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border-2 border-violet-100">
                    {p.avatar_url ? <img src={p.avatar_url} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-[12px] font-bold">
                          {(p.username || 'U')[0].toUpperCase()}
                        </div>}
                  </div>
                  <div>
                    <p className="text-[13.5px] font-semibold text-gray-900 flex items-center gap-1">
                      {p.username || p.full_name}
                      {isMe && <span className="text-[10px] bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full font-bold">Toi</span>}
                    </p>
                    <p className="text-[11px] text-gray-400">{formatNumber(p.xp_points)} XP</p>
                  </div>
                </div>
                <LevelBadge level={p.level} badge={p.level_badge} size="sm" />
                <span className="text-[13px] font-medium text-gray-700">{formatNumber(p.total_participations)}</span>
                <span className={`text-[12.5px] font-medium ${presence.color}`}>{presence.label}</span>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
