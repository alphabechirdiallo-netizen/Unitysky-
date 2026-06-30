'use client'
import { useState } from 'react'
import { Ticket, Trophy, Clock, CheckCircle, XCircle } from 'lucide-react'
import { useMyParticipations } from '@/hooks/useParticipants'
import { useAuth } from '@/hooks/useAuth'
import { formatCountdown } from '@/lib/utils'
import { StarField } from '@/components/ui/StarField'

type Tab = 'active' | 'won' | 'lost'

export default function MesParticipationsPage() {
  const [tab, setTab] = useState<Tab>('active')
  const { profile } = useAuth()
  const { participations, loading } = useMyParticipations(profile?.id)

  const filtered = participations.filter((p: any) => {
    if (tab === 'active') return p.sky_status === 'active'
    if (tab === 'won') return p.is_winner
    if (tab === 'lost') return p.sky_status === 'ended' && !p.is_winner
    return true
  })

  return (
    <div className="us-main">
      <div className="relative" style={{ minHeight: 130, background: 'linear-gradient(135deg,#3D2000,#1A0A00)' }}>
        <img src="/images/gift-cart.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.15 }} />
        <StarField count={20} />
        <div className="relative z-10 px-5 pt-6 pb-5">
          <h1 className="text-[24px] font-black mb-1 flex items-center gap-2" style={{ color: 'var(--us-text)' }}>
            <Ticket size={22} style={{ color: 'var(--us-orange)' }} /> Mes participations
          </h1>
          <p className="text-[13px]" style={{ color: 'var(--us-text3)' }}>Tous tes Skies en un coup d'œil</p>
        </div>
      </div>

      <div className="px-4 -mt-1 relative z-10">
        {/* Stats */}
        {profile && (
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            <div className="us-stat-chip"><strong>{profile.total_participations ?? 0}</strong><span>Participations</span></div>
            <div className="us-stat-chip"><strong style={{ color: 'var(--us-gold)' }}>{profile.total_wins ?? 0}</strong><span>Gagnés</span></div>
            <div className="us-stat-chip"><strong>{(profile.xp_points ?? 0).toLocaleString('fr-FR')}</strong><span>XP</span></div>
          </div>
        )}

        {/* Tabs */}
        <div className="us-tabs mb-5">
          {[{v:'active' as Tab,l:'En cours'},{v:'won' as Tab,l:'Gagnés'},{v:'lost' as Tab,l:'Terminés'}].map(t => (
            <button key={t.v} className={`us-tab ${tab === t.v ? 'active' : ''}`} onClick={() => setTab(t.v)}>{t.l}</button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">{[1,2].map(i => <div key={i} className="h-32 rounded-2xl animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <Ticket size={44} style={{ color: 'rgba(232,130,26,0.3)', margin: '0 auto 14px' }} />
            <p className="font-bold text-[14px] mb-1" style={{ color: 'var(--us-text2)' }}>Aucune participation ici</p>
            <a href="/evenements" className="text-[13px] font-semibold" style={{ color: 'var(--us-orange2)' }}>
              Découvrir les événements →
            </a>
          </div>
        ) : (
          <div className="space-y-3 pb-4">
            {filtered.map((p: any) => (
              <div key={p.participation_id} className="us-card-warm overflow-hidden flex">
                <div className="w-24 flex-shrink-0">
                  {p.cover_image_url
                    ? <img src={p.cover_image_url} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full" style={{ background: 'linear-gradient(135deg,#3D2000,#2D1500)' }} />}
                </div>
                <div className="flex-1 p-3 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-[13.5px] leading-tight" style={{ color: 'var(--us-text)' }}>{p.sky_title}</h3>
                    {p.is_winner ? (
                      <span className="us-badge us-badge-gold flex-shrink-0 ml-2"><Trophy size={9} /> Gagné</span>
                    ) : p.sky_status === 'active' ? (
                      <span className="us-badge us-badge-orange flex-shrink-0 ml-2"><Clock size={9} /> En cours</span>
                    ) : (
                      <span className="us-badge flex-shrink-0 ml-2" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--us-text3)' }}>
                        <XCircle size={9} /> Terminé
                      </span>
                    )}
                  </div>
                  <p className="text-[11.5px] mb-2 truncate" style={{ color: 'var(--us-text3)' }}>{p.reward_description}</p>

                  {p.total_challenges > 0 && (
                    <div className="mb-1">
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <div className="h-full rounded-full" style={{ width: `${((p.completed_challenges||0)/p.total_challenges)*100}%`, background: 'var(--us-grad)' }} />
                      </div>
                    </div>
                  )}

                  <p className="text-[11px]" style={{ color: 'var(--us-text3)' }}>
                    {p.sky_status === 'active' ? formatCountdown(p.seconds_remaining) : `Terminé`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
