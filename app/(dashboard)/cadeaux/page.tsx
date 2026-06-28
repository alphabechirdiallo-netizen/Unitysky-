'use client'
import { Gift, Star, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { SkyCard } from '@/components/skies/SkyCard'
import { Confetti } from '@/components/ui/Confetti'

type FilterStatus = 'all' | 'active' | 'ended'

// Catégories visuelles avec images locales
const CATEGORIES = [
  { label: 'Tous', val: 'all', img: '/images/gift-pink-gold.jpg' },
  { label: 'En cours', val: 'active', img: '/images/balloons.jpg' },
  { label: 'Terminés', val: 'ended', img: '/images/christmas-gifts.jpg' },
]

export default function CadeauxPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rewards, setRewards] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<FilterStatus>('all')
  const supabase = createClient()

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    let q = sb.from('v_rewards_catalog').select('*')
      .order('is_featured', { ascending: false })
      .order('starts_at', { ascending: false })
    if (filter !== 'all') q = q.eq('sky_status', filter)
    q.then(({ data }: { data: unknown[] | null }) => {
      if (data) setRewards(data)
      setLoading(false)
    })
  }, [filter, supabase])

  return (
    <div className="page-enter">

      {/* ── Hero avec image cadeau ── */}
      <div className="relative mx-5 mt-5 mb-7 rounded-3xl overflow-hidden min-h-[220px] flex items-center">
        <img src="/images/gift-pink-gold.jpg" alt=""
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,rgba(124,58,237,0.92) 0%,rgba(236,72,153,0.78) 100%)' }} />
        <Confetti count={22} />

        <div className="relative z-10 px-10 py-10 flex items-center justify-between w-full">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 rounded-full px-3.5 py-1.5 text-[11.5px] text-white font-bold mb-4 backdrop-blur-sm">
              <Gift className="w-3.5 h-3.5" /> Catalogue complet
            </div>
            <h1 className="text-[32px] font-black text-white leading-tight mb-2">
              Tous les cadeaux
            </h1>
            <p className="text-white/65 text-[14px] max-w-sm">
              Skies passés, présents et à venir. Chaque cadeau est une promesse tenue.
            </p>
          </div>
          <div className="hidden lg:flex flex-col gap-3 items-end">
            <img src="/images/mascot-monster.jpeg" alt=""
              className="w-28 h-28 object-cover rounded-2xl float-anim shadow-[0_20px_60px_rgba(0,0,0,0.3)]" />
            <img src="/images/mascot-heart.jpeg" alt=""
              className="w-16 h-16 object-cover rounded-xl shadow-lg"
              style={{ animation: 'float 5s ease-in-out 1s infinite' }} />
          </div>
        </div>
      </div>

      <div className="px-5 pb-10">

        {/* ── Filtres visuels ── */}
        <div className="flex gap-3 mb-7 overflow-x-auto pb-2">
          {CATEGORIES.map(c => (
            <button
              key={c.val}
              onClick={() => setFilter(c.val as FilterStatus)}
              className={[
                'relative flex-shrink-0 rounded-2xl overflow-hidden h-16 px-6 flex items-center gap-3 font-bold text-[13.5px] transition-all',
                filter === c.val
                  ? 'ring-2 ring-violet-600 ring-offset-2 shadow-lg scale-[1.02]'
                  : 'opacity-70 hover:opacity-90 hover:scale-[1.01]',
              ].join(' ')}>
              <img src={c.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className={[
                'absolute inset-0',
                filter === c.val
                  ? 'bg-violet-700/75'
                  : 'bg-black/50',
              ].join(' ')} />
              <span className="relative text-white">{c.label}</span>
              {filter === c.val && (
                <span className="relative bg-white text-violet-700 text-[10px] font-black px-2 py-0.5 rounded-full">
                  Actif
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Featured banner ── */}
        {!loading && rewards.filter((r: { is_featured: boolean }) => r.is_featured).length > 0 && (
          <div className="relative rounded-3xl overflow-hidden mb-7 min-h-[100px] flex items-center">
            <img src="/images/pinata-party.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-600/80 to-orange-500/70" />
            <div className="relative z-10 px-8 py-5 flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <Star className="w-6 h-6 text-amber-300 flex-shrink-0" fill="#FCD34D" />
                <div>
                  <p className="text-[11px] text-amber-200 font-bold uppercase tracking-wider">Sky en vedette</p>
                  <p className="text-white font-extrabold text-[15px]">
                    {rewards.find((r: { is_featured: boolean; title: string }) => r.is_featured)?.title}
                  </p>
                </div>
              </div>
              <button className="bg-white text-amber-700 font-bold px-5 py-2 rounded-full text-[13px] hover:bg-amber-50 transition-all flex items-center gap-1.5">
                Voir <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ── Grille cadeaux ── */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-52 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : rewards.length === 0 ? (
          <div className="relative rounded-3xl overflow-hidden min-h-[200px] flex items-center justify-center">
            <img src="/images/gift-tag-foryou.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
            <div className="relative z-10 text-center py-16">
              <Gift className="w-14 h-14 text-violet-300 mx-auto mb-4" />
              <p className="text-gray-600 font-bold text-[16px]">Aucun cadeau trouvé.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {rewards.map((r: { sky_id: string; sky_status: string }) => (
              <SkyCard
                key={r.sky_id}
                sky={{ ...r, id: r.sky_id, status: r.sky_status }}
                showWinner
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
