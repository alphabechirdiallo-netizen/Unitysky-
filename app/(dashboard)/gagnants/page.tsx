'use client'
import { Trophy, Play, Gift } from 'lucide-react'
import { useWinners } from '@/hooks/useParticipants'
import { Confetti } from '@/components/ui/Confetti'
import { LevelBadge } from '@/components/ui/LevelBadge'

export default function GagnantsPage() {
  const { winners, videos, loading } = useWinners()

  return (
    <div className="page-enter">

      {/* ── Hero champagne ── */}
      <div className="relative mx-5 mt-5 mb-7 rounded-3xl overflow-hidden min-h-[220px] flex items-center">
        <img src="/images/christmas-gifts.jpg" alt=""
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,rgba(15,12,41,0.88) 0%,rgba(124,58,237,0.7) 100%)' }} />
        <Confetti count={40} />

        <div className="relative z-10 px-10 py-10 flex items-center justify-between w-full">
          <div>
            <div className="text-[48px] mb-2">🥂</div>
            <h1 className="text-[30px] font-black text-white mb-2">Hall of Fame</h1>
            <p className="text-white/55 text-[14px] max-w-sm">
              Découvre tous les gagnants UnitySky et leurs vidéos de célébration.
            </p>
          </div>
          <div className="hidden lg:flex flex-col gap-3 items-end">
            <img src="/images/gift-pink-gold.jpg" alt=""
              className="w-32 h-32 object-cover rounded-3xl float-anim shadow-[0_20px_60px_rgba(0,0,0,0.4)] border-2 border-white/20" />
            <div className="flex gap-2">
              <img src="/images/balloons.jpg" alt=""
                className="w-16 h-16 object-cover rounded-2xl opacity-70"
                style={{ animation: 'float 5s ease-in-out 0.5s infinite' }} />
              <img src="/images/pinata-party.jpg" alt=""
                className="w-16 h-16 object-cover rounded-2xl opacity-70"
                style={{ animation: 'float 6s ease-in-out 1.5s infinite' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-10">

        {/* ── Vidéos champagne — winner_videos ── */}
        {videos.length > 0 && (
          <div className="mb-8">
            <h2 className="text-[20px] font-extrabold text-gray-900 mb-5 flex items-center gap-2">
              <Play className="w-5 h-5 text-pink-500" fill="#EC4899" />
              Vidéos des gagnants
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {videos.map((v: any) => (
                <div key={v.id}
                  className="bg-white rounded-3xl border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="relative h-44 bg-gray-50 overflow-hidden">
                    {v.thumbnail_url
                      ? <img src={v.thumbnail_url} alt={v.title || 'Vidéo gagnant'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      : (
                        <div className="w-full h-full relative">
                          <img src="/images/christmas-gifts.jpg" alt="" className="w-full h-full object-cover opacity-40" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Play className="w-10 h-10 text-violet-400" />
                          </div>
                        </div>
                      )
                    }
                    {/* Play overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl">
                        <Play className="w-6 h-6 text-violet-700 ml-1" fill="#7C3AED" />
                      </div>
                    </div>
                    {v.duration_seconds && (
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[11px] px-2 py-0.5 rounded-md font-medium backdrop-blur-sm">
                        {Math.floor(v.duration_seconds / 60)}:{String(v.duration_seconds % 60).padStart(2, '0')}
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-gray-900 text-[14px] mb-1">{v.title || 'Vidéo de célébration 🥂'}</p>
                    {v.description && (
                      <p className="text-[12px] text-gray-500 line-clamp-2 mb-2">{v.description}</p>
                    )}
                    {v.video_url && (
                      <a href={v.video_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[12.5px] text-violet-600 font-semibold hover:underline">
                        <Play className="w-3.5 h-3.5" /> Regarder la vidéo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Liste des gagnants ── */}
        <h2 className="text-[20px] font-extrabold text-gray-900 mb-5 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" fill="#F59E0B" />
          Tous les gagnants
        </h2>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 h-20 animate-pulse" />
            ))}
          </div>
        ) : winners.length === 0 ? (
          <div className="relative rounded-3xl overflow-hidden min-h-[200px] flex items-center justify-center">
            <img src="/images/gift-pink-gold.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
            <div className="relative z-10 text-center py-16">
              <Trophy className="w-14 h-14 text-amber-300 mx-auto mb-4" />
              <p className="text-gray-600 font-bold text-[16px]">Aucun gagnant pour le moment.</p>
              <p className="text-gray-400 text-[13.5px] mt-1">Le premier gagnant sera annoncé très bientôt !</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {winners.map((w: any, i: number) => (
              <div key={w.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 hover:border-amber-200 hover:shadow-md transition-all duration-300 group">

                {/* Rang podium */}
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 flex items-center justify-center text-[20px] flex-shrink-0">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (
                    <Trophy className="w-4 h-4 text-amber-400" />
                  )}
                </div>

                {/* Avatar */}
                <div className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-violet-100 group-hover:border-violet-300 transition-colors">
                  {w.profiles?.avatar_url
                    ? <img src={w.profiles.avatar_url} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-[14px] font-black">
                        {(w.profiles?.username || 'U')[0]?.toUpperCase()}
                      </div>
                  }
                </div>

                {/* Infos gagnant */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <p className="font-extrabold text-gray-900 text-[14.5px]">
                      {w.profiles?.username || w.profiles?.full_name || 'Gagnant UnitySky'}
                    </p>
                    {w.profiles?.level && <LevelBadge level={w.profiles.level} size="sm" />}
                  </div>
                  <p className="text-[12.5px] text-gray-500 truncate flex items-center gap-1">
                    <Gift className="w-3 h-3 text-violet-400 flex-shrink-0" />
                    {w.skies?.reward_description || w.skies?.title || 'Récompense UnitySky'}
                  </p>
                </div>

                {/* Sky cover mini */}
                {w.skies?.cover_image_url && (
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 hidden lg:block">
                    <img src={w.skies.cover_image_url} alt="" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Statut + date */}
                <div className="text-right flex-shrink-0">
                  <span className={[
                    'text-[11px] font-bold px-3 py-1 rounded-full border block mb-1',
                    w.reward_status === 'delivered'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : w.reward_status === 'processing'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-gray-50 text-gray-500 border-gray-200',
                  ].join(' ')}>
                    {w.reward_status === 'delivered'
                      ? '✓ Livré'
                      : w.reward_status === 'processing'
                      ? 'En cours'
                      : 'En attente'}
                  </span>
                  <p className="text-[11px] text-gray-400">
                    {new Date(w.selected_at).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Bannière rejoindre ── */}
        <div className="relative rounded-3xl overflow-hidden mt-8 min-h-[150px] flex items-center">
          <img src="/images/happy-girl.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(90deg,rgba(124,58,237,0.92) 0%,rgba(236,72,153,0.75) 100%)' }} />
          <div className="relative z-10 px-10 py-8 flex items-center justify-between w-full">
            <div>
              <p className="text-white font-black text-[20px] mb-1">Et toi, quand est-ce que c'est ton tour ?</p>
              <p className="text-white/65 text-[13.5px]">Rejoins des milliers de gagnants — commence dès maintenant.</p>
            </div>
            <a href="/evenements"
              className="flex-shrink-0 ml-8 bg-white text-violet-700 font-black px-7 py-3 rounded-full text-[14px] hover:bg-violet-50 transition-all shadow-lg flex items-center gap-2">
              <Trophy className="w-4 h-4" /> Participer
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}
