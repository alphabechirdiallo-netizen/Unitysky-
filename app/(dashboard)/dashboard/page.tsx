'use client'
import { useEffect, useRef, useState } from 'react'
import { Rocket, Gift, ChevronRight, Star, Zap, Trophy, Clock, Users, Play } from 'lucide-react'
import { useSkies } from '@/hooks/useSkies'
import { useAuth } from '@/hooks/useAuth'
import { SkyCard } from '@/components/skies/SkyCard'
import { StarField } from '@/components/ui/StarField'
import { useRouter } from 'next/navigation'
import { formatCountdown } from '@/lib/utils'

const DREAM_SLIDES = [
  { img: '/images/lamborghini-villa.jpg',  label: 'Voitures de luxe',      sub: '"Les clés dans les mains — incroyable."' },
  { img: '/images/maldives.jpg',           label: 'Voyages aux Maldives',   sub: '"7 jours en paradis, offerts par UnitySky."' },
  { img: '/images/iphone-purple.jpg',      label: 'iPhone 14 Pro Max',      sub: '"Reçu en 48h — merci UnitySky !"' },
  { img: '/images/ps5.jpg',               label: 'PlayStation 5',           sub: '"Mon rêve de gamer devenu réalité."' },
  { img: '/images/mercedes-g63.jpg',       label: 'Mercedes G63 AMG',       sub: '"Je n\'aurais jamais cru que c\'était possible."' },
  { img: '/images/airplane-sunset.jpg',    label: 'Voyages en business',    sub: '"Paris → Dubai aller-retour — waouh !"' },
]

const REWARD_CATEGORIES = [
  { img: '/images/ps5.jpg',             label: 'Gaming',       val: 'gaming' },
  { img: '/images/iphone-gold.jpg',     label: 'Tech',         val: 'tech' },
  { img: '/images/lamborghini-pink.jpg',label: 'Voitures',     val: 'auto' },
  { img: '/images/maldives.jpg',        label: 'Voyages',      val: 'travel' },
  { img: '/images/samsung-s23.jpg',     label: 'Smartphones',  val: 'phone' },
  { img: '/images/hotel-luxury.jpg',    label: 'Hôtels',       val: 'hotel' },
]

export default function DashboardPage() {
  const { skies, loading } = useSkies('active')
  const { profile } = useAuth()
  const router = useRouter()
  const [slide, setSlide] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)

  // Auto-slide
  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % DREAM_SLIDES.length), 4000)
    return () => clearInterval(t)
  }, [])

  // Touch swipe for slider
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    let startX = 0
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX }
    const onEnd = (e: TouchEvent) => {
      const diff = startX - e.changedTouches[0].clientX
      if (Math.abs(diff) > 50) setSlide(s => diff > 0 ? (s + 1) % DREAM_SLIDES.length : (s - 1 + DREAM_SLIDES.length) % DREAM_SLIDES.length)
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchend', onEnd, { passive: true })
    return () => { el.removeEventListener('touchstart', onStart); el.removeEventListener('touchend', onEnd) }
  }, [])

  return (
    <div className="us-main">

      {/* ═══ HERO BANNER ═══ */}
      <section className="relative overflow-hidden" style={{ minHeight: 300, background: 'linear-gradient(180deg,#3D2000 0%,#1A0A00 100%)' }}>
        <StarField count={50} />

        {/* BG image with crossfade */}
        <div className="absolute inset-0">
          {DREAM_SLIDES.map((s, i) => (
            <div key={i} className="absolute inset-0 transition-opacity duration-1000"
              style={{ opacity: i === slide ? 0.25 : 0 }}>
              <img src={s.img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(26,10,0,0.5) 0%,rgba(26,10,0,0.95) 100%)' }} />
        </div>

        <div className="relative z-10 px-5 pt-6 pb-8">
          {/* Greeting */}
          <p className="text-[13px] font-medium mb-1" style={{ color: 'var(--us-text3)' }}>
            Bonjour, {profile?.username || profile?.full_name || 'Skyplayer'} ! 👋
          </p>
          <h1 className="text-[28px] font-black leading-tight mb-1">
            <span style={{ color: 'var(--us-text)' }}>Bienvenue sur </span>
            <span className="shimmer-text">UnitySky</span>
          </h1>
          <p className="text-[13px] mb-5" style={{ color: 'var(--us-text3)' }}>
            L'univers des rêves, des cadeaux et des victoires.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { val: profile?.total_participations ?? 0, label: 'Participations', icon: '🎯' },
              { val: skies.length, label: 'Événements', icon: '🔥' },
              { val: profile?.total_wins ?? 0, label: 'Victoires', icon: '🏆' },
            ].map((s, i) => (
              <div key={i} className="us-stat-chip">
                <div style={{ fontSize: 20, marginBottom: 2 }}>{s.icon}</div>
                <strong>{s.val}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex gap-3">
            <button className="btn-us flex-1 flex items-center justify-center gap-2"
              onClick={() => router.push('/evenements')}>
              <Rocket size={16} /> Participer
            </button>
            <button className="btn-us-outline flex-1 flex items-center justify-center gap-2"
              onClick={() => router.push('/cadeaux')}>
              <Gift size={16} /> Cadeaux
            </button>
          </div>
        </div>

        {/* Mascottes flottantes */}
        <div className="absolute right-4 top-10 pointer-events-none z-20 hidden sm:block">
          <img src="/images/mascot-monster.jpeg" alt=""
            className="w-28 h-28 rounded-2xl object-cover float-anim"
            style={{ filter: 'drop-shadow(0 10px 30px rgba(232,130,26,0.5))' }} />
        </div>
      </section>

      <div className="px-4 pt-5 space-y-7">

        {/* ═══ ÉVÉNEMENTS À NE PAS MANQUER ═══ */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="us-section-title flex items-center gap-2">
              <Zap size={18} style={{ color: 'var(--us-orange)' }} />
              Événements à ne pas manquer
            </h2>
            <button className="flex items-center gap-1 text-[13px] font-semibold" style={{ color: 'var(--us-orange2)' }}
              onClick={() => router.push('/evenements')}>
              Voir tout <ChevronRight size={16} />
            </button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map(i => <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: 'rgba(255,255,255,0.05)' }} />)}
            </div>
          ) : skies.length === 0 ? (
            <div className="relative rounded-2xl overflow-hidden h-40 flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(232,130,26,0.2)' }}>
              <div className="text-center">
                <img src="/images/gift-open-magic.jpg" alt="" className="w-16 h-16 object-cover rounded-xl mx-auto mb-2 opacity-50" />
                <p className="text-[13px] font-medium" style={{ color: 'var(--us-text3)' }}>Des Skies arrivent très bientôt…</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {skies.slice(0, 3).map(sky => (
                <SkyCard key={sky.id} sky={sky} onParticipate={() => router.push('/evenements')} />
              ))}
            </div>
          )}
        </section>

        {/* ═══ CATÉGORIES ═══ */}
        <section>
          <h2 className="us-section-title flex items-center gap-2 mb-4">
            <Gift size={18} style={{ color: 'var(--us-orange)' }} />
            Tous les cadeaux
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {REWARD_CATEGORIES.map(cat => (
              <div key={cat.val}
                className="relative rounded-2xl overflow-hidden cursor-pointer group"
                style={{ aspectRatio: '1', border: '1px solid rgba(232,130,26,0.1)' }}
                onClick={() => router.push('/cadeaux')}>
                <img src={cat.img} alt={cat.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 40%,rgba(0,0,0,0.8))' }} />
                <div className="absolute bottom-2 left-0 right-0 text-center">
                  <p className="text-white font-bold text-[12px]">{cat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ SLIDER DREAM ═══ */}
        <section>
          <h2 className="us-section-title flex items-center gap-2 mb-4">
            <Star size={18} style={{ color: 'var(--us-gold)' }} />
            Tout ça peut être à toi
          </h2>
          <div ref={sliderRef} className="relative rounded-2xl overflow-hidden" style={{ height: 220 }}>
            {DREAM_SLIDES.map((s, i) => (
              <div key={i} className="absolute inset-0 transition-opacity duration-1000"
                style={{ opacity: i === slide ? 1 : 0, pointerEvents: i === slide ? 'auto' : 'none' }}>
                <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 30%,rgba(0,0,0,0.85))' }} />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="us-badge us-badge-gold mb-2 inline-flex">⭐ SKY UNITYSKY</span>
                  <h3 className="text-white font-extrabold text-[17px] leading-tight mb-1">{s.label}</h3>
                  <p className="text-[12.5px] italic" style={{ color: 'rgba(255,255,255,0.65)' }}>{s.sub}</p>
                </div>
              </div>
            ))}
            {/* Dots */}
            <div className="absolute bottom-3 right-4 flex gap-1.5">
              {DREAM_SLIDES.map((_, i) => (
                <div key={i} className="rounded-full transition-all duration-300"
                  style={{ width: i === slide ? 18 : 6, height: 6, background: i === slide ? 'var(--us-orange)' : 'rgba(255,255,255,0.3)' }}
                  onClick={() => setSlide(i)} />
              ))}
            </div>
          </div>
        </section>

        {/* ═══ BANNIÈRE GAGNANTS ═══ */}
        <section>
          <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: 140 }}>
            <img src="/images/trophy-winner.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(26,10,0,0.88),rgba(45,21,0,0.7))' }} />
            <StarField count={20} />
            <div className="relative z-10 p-5 flex items-center justify-between h-full" style={{ minHeight: 140 }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--us-gold)' }}>Hall of Fame</p>
                <h3 className="text-[18px] font-extrabold text-white mb-1">Nos derniers gagnants</h3>
                <p className="text-[12.5px]" style={{ color: 'rgba(255,255,255,0.55)' }}>Le prochain, c'est peut-être toi.</p>
              </div>
              <button className="btn-us text-[13px] flex-shrink-0 ml-4"
                style={{ padding: '10px 16px', borderRadius: '12px' }}
                onClick={() => router.push('/gagnants')}>
                <Trophy size={14} className="inline mr-1.5" /> Voir
              </button>
            </div>
          </div>
        </section>

        {/* ═══ CONFETTI PARTY + CTA FINAL ═══ */}
        <section>
          <div className="relative rounded-2xl overflow-hidden text-center" style={{ minHeight: 180 }}>
            <img src="/images/confetti-party.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(26,10,0,0.75),rgba(26,10,0,0.9))' }} />
            <StarField count={25} />
            <div className="relative z-10 py-10 px-5">
              <img src="/images/mascot-monster.jpeg" alt=""
                className="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 float-anim"
                style={{ border: '2px solid rgba(232,130,26,0.5)', boxShadow: '0 0 30px rgba(232,130,26,0.4)' }} />
              <h3 className="text-[20px] font-black text-white mb-1.5">
                Prêt à changer ta vie ?
              </h3>
              <p className="text-[13px] mb-5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Des milliers de personnes gagnent chaque jour. Pourquoi pas toi ?
              </p>
              <button className="btn-us inline-flex items-center gap-2 px-8"
                onClick={() => router.push('/evenements')}>
                <Rocket size={16} /> Participer maintenant
              </button>
            </div>
          </div>
        </section>

        {/* ═══ IMAGES LIFESTYLE ═══ */}
        <section>
          <h2 className="us-section-title mb-4">L'univers UnitySky ✨</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { img: '/images/confetti-party.jpg', title: 'La joie de gagner', sub: '"Nous étions fous de joie !"' },
              { img: '/images/money-rain.jpg', title: 'Cash & confettis', sub: '"1000€ sur mon compte le lendemain."' },
              { img: '/images/winner-party.jpg', title: 'Le grand soir', sub: '"C\'était irréel, j\'ai pleuré."' },
              { img: '/images/confetti-woman.jpg', title: 'L\'explosion de joie', sub: '"Je ne m\'y attendais vraiment pas !"' },
            ].map((item, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden cursor-pointer group" style={{ aspectRatio: '4/3' }}>
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 30%,rgba(0,0,0,0.8))' }} />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="text-white font-bold text-[12.5px] leading-tight">{item.title}</p>
                  <p className="text-[11px] italic" style={{ color: 'rgba(255,255,255,0.6)' }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
