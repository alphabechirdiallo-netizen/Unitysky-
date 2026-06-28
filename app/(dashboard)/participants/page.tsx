'use client'
import { useState } from 'react'
import { Search, Trophy, Gift } from 'lucide-react'
import { useParticipants } from '@/hooks/useParticipants'
import { useAuth } from '@/hooks/useAuth'
import { LevelBadge, XPBar } from '@/components/ui/LevelBadge'
import { formatPresence, formatNumber } from '@/lib/utils'

export default function ParticipantsPage() {
  const [search, setSearch] = useState('')
  const [minLevel, setMinLevel] = useState<number>(0)
  const { participants, loading } = useParticipants(search || undefined, minLevel || undefined)
  const { profile } = useAuth()

  const me = participants.find(p => p.id === profile?.id)

  return (
    <div className="page-enter p-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5 items-start">

        {/* LEFT: table */}
        <div>
          <h1 className="text-[22px] font-extrabold text-gray-900 mb-1">Participants</h1>
          <p className="text-[13.5px] text-gray-500 mb-5">Découvre les membres de la communauté UnitySky.</p>

          {/* Toolbar */}
          <div className="flex gap-3 mb-4">
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 flex-1 max-w-xs focus-within:border-violet-400 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.08)] transition-all">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher un participant..."
                className="outline-none text-[13.5px] flex-1 text-gray-800 placeholder-gray-400 bg-transparent font-[Inter]"
              />
            </div>
            <select
              value={minLevel}
              onChange={e => setMinLevel(Number(e.target.value))}
              className="bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-[13px] text-gray-700 outline-none cursor-pointer font-[Inter]"
            >
              <option value={0}>Tous les niveaux</option>
              <option value={20}>Niveau 20+</option>
              <option value={15}>Niveau 15+</option>
              <option value={10}>Niveau 10+</option>
              <option value={5}>Niveau 5+</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[50px_1fr_100px_110px_140px] px-5 py-3 bg-gray-50 border-b border-gray-100">
              {['#', 'Participant', 'Niveau', 'Participations', 'Dernière activité'].map(h => (
                <span key={h} className="text-[11.5px] font-semibold text-gray-400 uppercase tracking-wider">{h}</span>
              ))}
            </div>

            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="grid grid-cols-[50px_1fr_100px_110px_140px] px-5 py-4 border-b border-gray-50 animate-pulse">
                  <div className="h-4 bg-gray-100 rounded w-6" />
                  <div className="flex gap-3 items-center">
                    <div className="w-9 h-9 bg-gray-100 rounded-full" />
                    <div className="h-4 bg-gray-100 rounded w-24" />
                  </div>
                  <div className="h-4 bg-gray-100 rounded w-16" />
                  <div className="h-4 bg-gray-100 rounded w-10" />
                  <div className="h-4 bg-gray-100 rounded w-20" />
                </div>
              ))
            ) : participants.length === 0 ? (
              <div className="py-14 text-center text-gray-400">
                <Trophy className="w-10 h-10 mx-auto mb-3 text-gray-200" />
                <p className="font-medium">Aucun participant trouvé</p>
              </div>
            ) : (
              participants.map((p, i) => {
                const isMe = p.id === profile?.id
                const presence = formatPresence(p.last_seen_at)
                return (
                  <div key={p.id}
                    className={`grid grid-cols-[50px_1fr_100px_110px_140px] px-5 py-3.5 border-b border-gray-50 hover:bg-violet-50/30 transition-colors cursor-pointer items-center ${isMe ? 'bg-violet-50/60' : ''}`}>

                    {/* Rank */}
                    <span className={`text-[14px] font-bold ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-amber-700' : 'text-gray-600'}`}>
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                    </span>

                    {/* User */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border-2"
                        style={{ borderColor: p.level_color || '#7C3AED' }}>
                        {p.avatar_url
                          ? <img src={p.avatar_url} alt={p.username || ''} className="w-full h-full object-cover" />
                          : <div className="w-full h-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-[12px] font-bold">
                              {(p.username || 'U')[0].toUpperCase()}
                            </div>
                        }
                      </div>
                      <div>
                        <p className="text-[13.5px] font-semibold text-gray-900 flex items-center gap-1">
                          {p.username || p.full_name}
                          {isMe && <span className="text-[10px] bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full font-bold">Toi</span>}
                        </p>
                        <p className="text-[11px] text-gray-400">{p.total_wins > 0 ? `${p.total_wins} victoire${p.total_wins > 1 ? 's' : ''}` : 'Participant'}</p>
                      </div>
                    </div>

                    {/* Level */}
                    <LevelBadge level={p.level} badge={p.level_badge} size="sm" />

                    {/* Participations */}
                    <span className="text-[13px] font-medium text-gray-700">{formatNumber(p.total_participations)}</span>

                    {/* Activity */}
                    <span className={`text-[12.5px] font-medium ${presence.color}`}>
                      {presence.label}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* RIGHT: Ma carte */}
        {profile && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm sticky top-4">
            <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden border-[3px] border-violet-200">
              {profile.avatar_url
                ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                : <div className="w-full h-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-xl font-black">
                    {(profile.username || 'U')[0].toUpperCase()}
                  </div>
              }
            </div>
            <p className="text-[14px] font-bold text-gray-900 mb-0.5">Toi</p>
            <p className="text-[16px] font-extrabold text-gray-900 mb-1">{profile.username || profile.full_name}</p>
            <LevelBadge level={profile.level} size="md" />

            <div className="mt-4 mb-3">
              <XPBar
                xp={profile.xp_points}
                currentLevelXp={0}
                nextLevelXp={me?.next_level_xp ?? null}
                pct={me?.level_progress_pct ?? null}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-[20px] font-extrabold text-gray-900">{profile.total_participations}</p>
                <p className="text-[11px] text-gray-500">Participations</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-[20px] font-extrabold text-gray-900">{profile.total_wins}</p>
                <p className="text-[11px] text-gray-500">Cadeaux gagnés</p>
              </div>
            </div>

            <a href="/compte"
              className="block w-full btn-grad py-2.5 rounded-xl text-[13.5px] font-bold text-center">
              <Gift className="w-4 h-4 inline mr-1.5" /> Voir mon profil
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
