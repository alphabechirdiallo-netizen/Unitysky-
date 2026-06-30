'use client'
import { useState } from 'react'
import { Trophy, Search } from 'lucide-react'
import { useParticipants } from '@/hooks/useParticipants'
import { useAuth } from '@/hooks/useAuth'
import { formatNumber } from '@/lib/utils'
import { StarField } from '@/components/ui/StarField'

const PERIODS = [
  { v: 'global', l: 'Global' },
  { v: 'month', l: 'Mensuel' },
  { v: 'week', l: 'Hebdo' },
]

function rankStyle(i: number) {
  if (i === 0) return { color: 'var(--us-gold)', icon: '🥇' }
  if (i === 1) return { color: '#C0C0C0', icon: '🥈' }
  if (i === 2) return { color: '#CD7F32', icon: '🥉' }
  return { color: 'var(--us-text3)', icon: null }
}

export default function ClassementsPage() {
  const [period, setPeriod] = useState('global')
  const [search, setSearch] = useState('')
  const { participants, loading } = useParticipants(search || undefined)
  const { profile } = useAuth()

  return (
    <div className="us-main">
      <div className="relative" style={{ minHeight: 130, background: 'linear-gradient(135deg,#3D2000,#1A0A00)' }}>
        <img src="/images/winner-party.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.15 }} />
        <StarField count={20} />
        <div className="relative z-10 px-5 pt-6 pb-5">
          <h1 className="text-[24px] font-black mb-1 flex items-center gap-2" style={{ color: 'var(--us-text)' }}>
            <Trophy size={22} style={{ color: 'var(--us-gold)' }} /> Classements
          </h1>
          <p className="text-[13px]" style={{ color: 'var(--us-text3)' }}>Les champions de la communauté</p>
        </div>
      </div>

      <div className="px-4 -mt-1 relative z-10">
        {/* Search */}
        <div className="flex items-center gap-2 us-input mb-4" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <Search size={16} style={{ color: 'var(--us-text3)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un participant..."
            className="flex-1 bg-transparent outline-none py-3" style={{ color: 'var(--us-text)', fontSize: 13.5 }} />
        </div>

        {/* Tabs */}
        <div className="us-tabs mb-5">
          {PERIODS.map(p => (
            <button key={p.v} className={`us-tab ${period === p.v ? 'active' : ''}`} onClick={() => setPeriod(p.v)}>{p.l}</button>
          ))}
        </div>

        {/* Podium top 3 */}
        {!loading && participants.length >= 3 && (
          <div className="flex items-end justify-center gap-2 mb-6 px-2">
            {[participants[1], participants[0], participants[2]].map((p, idx) => {
              const pos = idx === 1 ? 1 : idx === 0 ? 2 : 3
              const h = pos === 1 ? 90 : pos === 2 ? 65 : 50
              const medal = pos === 1 ? '🥇' : pos === 2 ? '🥈' : '🥉'
              return (
                <div key={p.id} className="flex flex-col items-center flex-1">
                  <div className="w-12 h-12 rounded-full overflow-hidden mb-1.5" style={{ border: `2px solid ${pos===1?'var(--us-gold)':pos===2?'#C0C0C0':'#CD7F32'}` }}>
                    {p.avatar_url ? <img src={p.avatar_url} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-white font-bold" style={{ background: 'var(--us-grad)' }}>{(p.username||'U')[0]}</div>}
                  </div>
                  <p className="text-[11px] font-bold truncate max-w-full" style={{ color: 'var(--us-text)' }}>{p.username}</p>
                  <p className="text-[9.5px] mb-1" style={{ color: 'var(--us-text3)' }}>{formatNumber(p.xp_points)} XP</p>
                  <div className="w-full rounded-t-lg flex items-start justify-center pt-1.5"
                    style={{ height: h, background: pos===1?'linear-gradient(180deg,#F5C842,#C99500)':pos===2?'linear-gradient(180deg,#D8D8D8,#9A9A9A)':'linear-gradient(180deg,#CD7F32,#8B5A2B)' }}>
                    <span style={{ fontSize: 18 }}>{medal}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="space-y-2">{[1,2,3,4,5].map(i => <div key={i} className="h-14 rounded-xl animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />)}</div>
        ) : (
          <div className="us-card-warm p-2 pb-4">
            {participants.map((p, i) => {
              const isMe = p.id === profile?.id
              const rs = rankStyle(i)
              return (
                <div key={p.id} className="flex items-center gap-3 px-3 py-3 rounded-xl"
                  style={{ background: isMe ? 'rgba(232,130,26,0.1)' : 'transparent', border: isMe ? '1px solid rgba(232,130,26,0.25)' : 'none' }}>
                  <span className="w-6 text-center font-extrabold text-[14px]" style={{ color: rs.color }}>
                    {rs.icon || i + 1}
                  </span>
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0" style={{ border: '1.5px solid rgba(232,130,26,0.3)' }}>
                    {p.avatar_url ? <img src={p.avatar_url} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-white text-[12px] font-bold" style={{ background: 'var(--us-grad)' }}>{(p.username||'U')[0]}</div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[13.5px] truncate flex items-center gap-1.5" style={{ color: 'var(--us-text)' }}>
                      {p.username || p.full_name}
                      {isMe && <span className="us-badge us-badge-orange" style={{ fontSize: 9, padding: '1px 6px' }}>Toi</span>}
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--us-text3)' }}>Niveau {p.level} · {p.total_wins} victoires</p>
                  </div>
                  <span className="font-extrabold text-[14px]" style={{ color: 'var(--us-gold)' }}>{formatNumber(p.xp_points)}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
