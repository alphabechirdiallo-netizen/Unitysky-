'use client'
import { useState } from 'react'
import { Calendar, Gift, Search } from 'lucide-react'
import { useSkies } from '@/hooks/useSkies'
import { SkyCard } from '@/components/skies/SkyCard'
import { useRouter } from 'next/navigation'
import { StarField } from '@/components/ui/StarField'

type Filter = 'all' | 'active' | 'ended'

export default function EvenementsPage() {
  const [filter, setFilter] = useState<Filter>('active')
  const [search, setSearch] = useState('')
  const { skies, loading } = useSkies(filter === 'all' ? undefined : filter)
  const router = useRouter()

  const filtered = skies.filter(s => s.title?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="us-main">
      {/* Hero */}
      <div className="relative" style={{ minHeight: 130, background: 'linear-gradient(135deg,#2D1500,#1A0A00)' }}>
        <img src="/images/pinata-party.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.18 }} />
        <StarField count={20} />
        <div className="relative z-10 px-5 pt-6 pb-5">
          <h1 className="text-[24px] font-black mb-1" style={{ color: 'var(--us-text)' }}>Tous les événements</h1>
          <p className="text-[13px]" style={{ color: 'var(--us-text3)' }}>
            Rejoins un Sky avant qu'il ne disparaisse !
          </p>
        </div>
      </div>

      <div className="px-4 -mt-2 relative z-10">
        {/* Search */}
        <div className="flex items-center gap-2 us-input mb-4" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <Search size={16} style={{ color: 'var(--us-text3)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un événement..."
            className="flex-1 bg-transparent outline-none py-3" style={{ color: 'var(--us-text)', fontSize: 13.5 }} />
        </div>

        {/* Tabs */}
        <div className="us-tabs mb-5">
          {[{ v: 'all' as Filter, l: 'Tous' }, { v: 'active' as Filter, l: 'En cours' }, { v: 'ended' as Filter, l: 'Terminés' }].map(t => (
            <button key={t.v} className={`us-tab ${filter === t.v ? 'active' : ''}`} onClick={() => setFilter(t.v)}>
              {t.l}
            </button>
          ))}
        </div>

        {/* Liste */}
        {loading ? (
          <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <img src="/images/gift-open-magic.jpg" alt="" className="w-20 h-20 object-cover rounded-2xl mx-auto mb-4" style={{ opacity: 0.4 }} />
            <p className="font-bold text-[15px] mb-1" style={{ color: 'var(--us-text2)' }}>Aucun événement trouvé</p>
            <p className="text-[13px]" style={{ color: 'var(--us-text3)' }}>Reviens bientôt, de nouveaux Skies arrivent !</p>
          </div>
        ) : (
          <div className="space-y-3 pb-4">
            {filtered.map(sky => (
              <SkyCard key={sky.id} sky={sky} onParticipate={() => router.push(`/evenements`)} showWinner />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
