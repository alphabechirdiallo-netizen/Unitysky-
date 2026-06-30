'use client'
import { Trophy, Play, Gift } from 'lucide-react'
import { useWinners } from '@/hooks/useParticipants'
import { StarField } from '@/components/ui/StarField'

export default function GagnantsPage() {
  const { winners, videos, loading } = useWinners()
  const recentWinner = winners[0]

  return (
    <div className="us-main">
      {/* Hero champagne */}
      <div className="relative" style={{ minHeight: 170 }}>
        <img src="/images/trophy-winner.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(26,10,0,0.55) 0%,rgba(26,10,0,0.95) 100%)' }} />
        <StarField count={30} />
        <div className="relative z-10 px-5 pt-7 pb-6 text-center">
          <div style={{ fontSize: 40 }} className="mb-1">🥂</div>
          <h1 className="text-[24px] font-black mb-1" style={{ color: 'var(--us-text)' }}>Hall of Fame</h1>
          <p className="text-[13px]" style={{ color: 'var(--us-text3)' }}>Les gagnants UnitySky et leurs célébrations</p>
        </div>
      </div>

      <div className="px-4 pt-2 space-y-6">

        {/* Mon dernier gagnant featured */}
        {recentWinner && (
          <section>
            <h2 className="us-section-title">Mes derniers gagnants</h2>
            <div className="relative rounded-2xl overflow-hidden" style={{ height: 200 }}>
              <img src={recentWinner.skies?.cover_image_url || '/images/lamborghini-villa.jpg'} alt=""
                className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 30%,rgba(0,0,0,0.85))' }} />

              {videos.find((v: any) => v.sky_id === recentWinner.sky_id) && (
                <button className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.9)' }}>
                    <Play size={26} fill="#E8821A" style={{ color: 'var(--us-orange)', marginLeft: 3 }} />
                  </div>
                </button>
              )}

              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-8 h-8 rounded-full overflow-hidden" style={{ border: '2px solid var(--us-gold)' }}>
                    {recentWinner.profiles?.avatar_url
                      ? <img src={recentWinner.profiles.avatar_url} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-white text-[11px] font-bold" style={{ background: 'var(--us-grad)' }}>
                          {(recentWinner.profiles?.username || 'U')[0]}
                        </div>}
                  </div>
                  <p className="text-white font-bold text-[14px]">{recentWinner.profiles?.username || 'Gagnant UnitySky'}</p>
                </div>
                <p className="text-[13px] font-semibold" style={{ color: 'var(--us-gold)' }}>
                  {recentWinner.skies?.reward_description || recentWinner.skies?.title}
                </p>
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Gagné le {new Date(recentWinner.selected_at).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Autres gagnants */}
        <section>
          <h2 className="us-section-title">Tous les gagnants</h2>

          {loading ? (
            <div className="space-y-2">{[1,2,3].map(i => <div key={i} className="h-16 rounded-xl animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />)}</div>
          ) : winners.length === 0 ? (
            <div className="text-center py-14">
              <Trophy size={44} style={{ color: 'rgba(245,200,66,0.3)', margin: '0 auto 14px' }} />
              <p className="font-bold text-[14px]" style={{ color: 'var(--us-text2)' }}>Aucun gagnant pour le moment</p>
              <p className="text-[12.5px]" style={{ color: 'var(--us-text3)' }}>Le premier gagnant arrive très bientôt !</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {winners.map((w: any, i: number) => (
                <div key={w.id} className="us-card-warm p-3 flex items-center gap-3">
                  <span className="w-7 text-center font-extrabold text-[13px]"
                    style={{ color: i === 0 ? 'var(--us-gold)' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : 'var(--us-text3)' }}>
                    {i < 3 ? ['🥇','🥈','🥉'][i] : i + 1}
                  </span>
                  <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0" style={{ border: '1.5px solid rgba(232,130,26,0.3)' }}>
                    {w.profiles?.avatar_url
                      ? <img src={w.profiles.avatar_url} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-white text-[13px] font-bold" style={{ background: 'var(--us-grad)' }}>
                          {(w.profiles?.username || 'U')[0]}
                        </div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[13.5px] truncate" style={{ color: 'var(--us-text)' }}>{w.profiles?.username || 'Gagnant'}</p>
                    <p className="text-[11.5px] truncate flex items-center gap-1" style={{ color: 'var(--us-text3)' }}>
                      <Gift size={10} /> {w.skies?.reward_description || w.skies?.title}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="us-badge" style={{
                      fontSize: 9.5,
                      background: w.reward_status === 'delivered' ? 'rgba(46,204,113,0.15)' : 'rgba(245,200,66,0.15)',
                      color: w.reward_status === 'delivered' ? '#2ECC71' : 'var(--us-gold)',
                      border: `1px solid ${w.reward_status === 'delivered' ? 'rgba(46,204,113,0.3)' : 'rgba(245,200,66,0.3)'}`,
                    }}>
                      {w.reward_status === 'delivered' ? 'Livré' : w.reward_status === 'processing' ? 'En cours' : 'En attente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <section>
          <div className="relative rounded-2xl overflow-hidden text-center" style={{ minHeight: 130 }}>
            <img src="/images/winner-excited.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(232,130,26,0.92),rgba(255,107,53,0.85))' }} />
            <div className="relative z-10 py-8 px-5">
              <p className="text-white font-extrabold text-[16px] mb-1">Et toi, c'est quand ton tour ?</p>
              <p className="text-[12.5px] mb-4" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Rejoins les milliers de gagnants UnitySky
              </p>
              <a href="/evenements" className="inline-block bg-white font-extrabold px-7 py-2.5 rounded-full text-[13.5px]"
                style={{ color: 'var(--us-orange-dark)' }}>
                Participer maintenant
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
