'use client'
import { Ticket, Trophy, CheckCircle, Clock, Gift } from 'lucide-react'
import { useMyParticipations } from '@/hooks/useParticipants'
import { useAuth } from '@/hooks/useAuth'
import { formatCountdown } from '@/lib/utils'

const STATUS_MAP: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  winner:    { label: 'Gagnant !',   color: 'text-amber-600 bg-amber-50 border-amber-200',   icon: <Trophy className="w-3.5 h-3.5" /> },
  completed: { label: 'Complété',    color: 'text-emerald-600 bg-emerald-50 border-emerald-200', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  active:    { label: 'En cours',    color: 'text-violet-600 bg-violet-50 border-violet-200', icon: <Clock className="w-3.5 h-3.5" /> },
  disqualified: { label: 'Disqualifié', color: 'text-red-500 bg-red-50 border-red-200',     icon: null },
}

export default function MesParticipationsPage() {
  const { profile } = useAuth()
  const { participations, loading } = useMyParticipations(profile?.id)

  return (
    <div className="page-enter p-6">
      <h1 className="text-[22px] font-extrabold text-gray-900 mb-1 flex items-center gap-2">
        <Ticket className="w-6 h-6 text-violet-600" /> Mes participations
      </h1>
      <p className="text-[13.5px] text-gray-500 mb-6">Tous les Skies auxquels tu as participé.</p>

      {/* Stats bar */}
      {profile && (
        <div className="grid grid-cols-3 gap-4 mb-7">
          {[
            { val: profile.total_participations, label: 'Total participations', color: 'from-violet-500 to-violet-700' },
            { val: profile.total_wins, label: 'Cadeaux gagnés', color: 'from-amber-400 to-orange-500' },
            { val: profile.xp_points.toLocaleString('fr-FR'), label: 'XP accumulés', color: 'from-pink-500 to-rose-600' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center flex-shrink-0`}>
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-[22px] font-black text-gray-900">{s.val}</p>
                <p className="text-[12px] text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-52 animate-pulse border border-gray-100" />)}
        </div>
      ) : participations.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <Ticket className="w-14 h-14 text-violet-200 mx-auto mb-4" />
          <h3 className="font-bold text-gray-700 text-lg mb-2">Aucune participation</h3>
          <p className="text-gray-400 text-[14px] mb-5">Rejoins ton premier Sky et tente ta chance !</p>
          <a href="/evenements" className="btn-grad inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[13.5px] font-bold">
            <Gift className="w-4 h-4" /> Voir les événements
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {participations.map(p => {
            const statusInfo = STATUS_MAP[p.participation_status] || STATUS_MAP.active
            return (
              <div key={p.participation_id}
                className={`bg-white rounded-2xl border overflow-hidden hover:shadow-lg transition-all duration-300 ${p.is_winner ? 'border-amber-300 shadow-amber-100' : 'border-gray-100'}`}>
                <div className="flex gap-0">
                  {/* Image */}
                  <div className="w-28 h-full min-h-[120px] flex-shrink-0 overflow-hidden">
                    {p.cover_image_url
                      ? <img src={p.cover_image_url} alt={p.sky_title} className="w-full h-full object-cover" />
                      : <div className="w-full h-full bg-gradient-to-br from-violet-100 to-pink-100 flex items-center justify-center">
                          <Gift className="w-8 h-8 text-violet-300" />
                        </div>
                    }
                  </div>
                  {/* Content */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-1.5">
                      <h3 className="font-bold text-gray-900 text-[14px] leading-tight">{p.sky_title}</h3>
                      <span className={`flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${statusInfo.color}`}>
                        {statusInfo.icon} {statusInfo.label}
                      </span>
                    </div>
                    <p className="text-[12px] text-gray-500 mb-2 line-clamp-1">{p.reward_description}</p>

                    {/* Progress challenges */}
                    {p.total_challenges && p.total_challenges > 0 && (
                      <div className="mb-2">
                        <div className="flex justify-between text-[11px] text-gray-400 mb-0.5">
                          <span>Défis</span>
                          <span>{p.completed_challenges || 0}/{p.total_challenges}</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full xp-bar"
                            style={{ width: `${((p.completed_challenges || 0) / p.total_challenges) * 100}%`, background: 'linear-gradient(135deg,#7C3AED,#EC4899)' }} />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-[11.5px] text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {p.sky_status === 'active' ? formatCountdown(p.seconds_remaining) : 'Terminé'}
                      </span>
                      {p.is_winner && p.winner_video_url && (
                        <a href={p.winner_video_url} target="_blank" rel="noopener noreferrer"
                          className="text-[11px] bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full font-semibold hover:bg-red-100 transition-colors">
                          Voir la vidéo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
