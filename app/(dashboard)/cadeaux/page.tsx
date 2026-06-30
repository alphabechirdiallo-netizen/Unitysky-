'use client'
import { useEffect, useState } from 'react'
import { Gift, Star } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { SkyCard } from '@/components/skies/SkyCard'
import { StarField } from '@/components/ui/StarField'

const CATS = [
  { v: 'all', l: 'Tous' },
  { v: 'tech', l: 'Technologie' },
  { v: 'auto', l: 'Voyage' },
  { v: 'mode', l: 'Mode' },
  { v: 'loisirs', l: 'Loisirs' },
]

export default function CadeauxPage() {
  const [cat, setCat] = useState('all')
  const [rewards, setRewards] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const sb = supabase as any
    sb.from('v_rewards_catalog').select('*')
      .order('is_featured', { ascending: false })
      .order('starts_at', { ascending: false })
      .then(({ data }: { data: any[] | null }) => { if (data) setRewards(data); setLoading(false) })
  }, [])

  const featured = rewards.find(r => r.is_featured)

  return (
    <div className="us-main">
      {/* Hero */}
      <div className="relative" style={{ minHeight: 160, background: 'linear-gradient(135deg,#3D2000,#1A0A00)' }}>
        <img src="/images/gift-pink-gold.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.2 }} />
        <StarField count={25} />
        <div className="relative z-10 px-5 pt-6 pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-black mb-1" style={{ color: 'var(--us-text)' }}>Tous les cadeaux</h1>
            <p className="text-[13px]" style={{ color: 'var(--us-text3)' }}>Le catalogue complet UnitySky</p>
          </div>
          <img src="/images/mascot-monster.jpeg" alt="" className="w-16 h-16 rounded-2xl object-cover float-anim"
            style={{ border: '2px solid rgba(232,130,26,0.4)' }} />
        </div>
      </div>

      <div className="px-4 -mt-1 relative z-10">
        {/* Featured banner */}
        {featured && (
          <div className="relative rounded-2xl overflow-hidden mb-5" style={{ height: 130 }}>
            <img src={featured.cover_image_url || '/images/lamborghini-villa.jpg'} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,rgba(26,10,0,0.92),rgba(26,10,0,0.4))' }} />
            <div className="absolute inset-0 flex items-center px-5">
              <div>
                <span className="us-badge us-badge-gold mb-2 inline-flex"><Star size={10} fill="currentColor" /> EN VEDETTE</span>
                <h3 className="text-white font-extrabold text-[16px]">{featured.title}</h3>
                <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.6)' }}>{featured.reward_description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Categories tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {CATS.map(c => (
            <button key={c.v} onClick={() => setCat(c.v)}
              className="flex-shrink-0 px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all"
              style={{
                background: cat === c.v ? 'var(--us-grad)' : 'rgba(255,255,255,0.06)',
                color: cat === c.v ? 'white' : 'var(--us-text3)',
                border: cat === c.v ? 'none' : '1px solid rgba(255,255,255,0.1)',
              }}>
              {c.l}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3">{[1,2,3,4].map(i => <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />)}</div>
        ) : rewards.length === 0 ? (
          <div className="text-center py-16">
            <Gift size={48} style={{ color: 'rgba(232,130,26,0.3)', margin: '0 auto 16px' }} />
            <p className="font-bold" style={{ color: 'var(--us-text2)' }}>Aucun cadeau trouvé</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {rewards.map(r => (
              <SkyCard key={r.sky_id} sky={{ ...r, id: r.sky_id, status: r.sky_status }} showWinner size="sm" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
