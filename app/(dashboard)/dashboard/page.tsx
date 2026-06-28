'use client'
import { Rocket, Gift, ChevronRight, Star, Zap, Heart } from 'lucide-react'
import { useSkies } from '@/hooks/useSkies'
import { useAuth } from '@/hooks/useAuth'
import { SkyCard } from '@/components/skies/SkyCard'
import { Confetti } from '@/components/ui/Confetti'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

// Images locales catégorisées
const DREAM_CARDS = [
  {
    src: '/images/ferrari-red.jpg',
    title: 'Des voitures de rêve',
    quote: '"Les clés dans les mains, j\'y croyais vraiment pas."',
    tag: 'Mobilité',
    color: '#EF4444',
  },
  {
    src: '/images/petra-travel.jpg',
    title: 'Des voyages inoubliables',
    quote: '"Petra, Bali, Tokyo… UnitySky m\'a ouvert le monde."',
    tag: 'Voyages',
    color: '#F59E0B',
  },
  {
    src: '/images/friends-sunset.jpg',
    title: 'Des moments pour toujours',
    quote: '"Ce coucher de soleil avec mes amis — offert par UnitySky."',
    tag: 'Expériences',
    color: '#EC4899',
  },
  {
    src: '/images/gaming-controller.jpg',
    title: 'Des setups gaming ultimes',
    quote: '"Mon setup de gamer pro, gagné en 3 clics."',
    tag: 'Gaming',
    color: '#8B5CF6',
  },
  {
    src: '/images/girls-bridge.jpg',
    title: 'La liberté de voyager',
    quote: '"San Francisco, Paris, Dubai — à toi de choisir."',
    tag: 'Liberté',
    color: '#06B6D4',
  },
  {
    src: '/images/gift-pink-gold.jpg',
    title: 'Des cadeaux qui brillent',
    quote: '"J\'ai ouvert la boîte et j\'ai pleuré de joie."',
    tag: 'Cadeaux',
    color: '#EC4899',
  },
]

// Slider images pour le hero
const HERO_SLIDES = [
  { src: '/images/balloons.jpg', opacity: 0.18 },
  { src: '/images/pinata-party.jpg', opacity: 0.15 },
  { src: '/images/christmas-gifts.jpg', opacity: 0.15 },
]

// Témoignages
const TESTIMONIALS = [
  {
    img: '/images/happy-girl.jpg',
    name: 'Amira K.',
    reward: 'Bon d\'achat 500€',
    text: 'J\'ai participé par curiosité et j\'ai gagné ! UnitySky c\'est sérieux et magique.',
  },
  {
    img: '/images/grocery-shopping.jpg',
    name: 'Thomas M.',
    reward: 'Courses offertes 1 mois',
    text: 'Incroyable — mes courses du mois complètement offertes. Merci UnitySky !',
  },
  {
    img: '/images/gift-cart.jpg',
    name: 'Sofia L.',
    reward: 'Carte cadeau 300€',
    text: 'Simple, rapide, honnête. J\'ai reçu ma carte en 48h chrono.',
  },
]

function useImageSlider(images: typeof HERO_SLIDES, interval = 4000) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % images.length), interval)
    return () => clearInterval(t)
  }, [images.length, interval])
  return current
}

export default function DashboardPage() {
  const { skies, loading } = useSkies('active')
  const { profile } = useAuth()
  const router = useRouter()
  const currentSlide = useImageSlider(HERO_SLIDES)
  const dreamRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  // Intersection observer pour animer la section dream
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (dreamRef.current) obs.observe(dreamRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div className="page-enter">

      {/* ═══════════════════════════════════════════
          HERO — Fond animé avec slider d'images
      ═══════════════════════════════════════════ */}
      <section className="relative min-h-[320px] flex items-center mx-5 mt-5 mb-7 rounded-3xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)' }}>

        {/* Slider d'images en fond */}
        {HERO_SLIDES.map((slide, i) => (
          <div key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === currentSlide ? slide.opacity : 0 }}>
            <img src={slide.src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}

        {/* Overlay gradient */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,rgba(15,12,41,0.85) 0%,rgba(48,43,99,0.7) 60%,rgba(36,36,62,0.5) 100%)' }} />

        {/* Confettis */}
        <Confetti count={28} />

        {/* Mascottes flottantes à droite */}
        <div className="absolute right-0 top-0 bottom-0 w-80 hidden lg:flex items-end justify-end overflow-hidden pointer-events-none">
          {/* Monstre jaune principal */}
          <img
            src="/images/mascot-monster.jpeg"
            alt=""
            className="w-52 float-anim drop-shadow-[0_20px_60px_rgba(236,72,153,0.4)] relative z-10 -mb-4"
            style={{ filter: 'drop-shadow(0 10px 40px rgba(124,58,237,0.6))' }}
          />
          {/* Cœur bleu en arrière */}
          <img
            src="/images/mascot-heart.jpeg"
            alt=""
            className="absolute right-2 top-4 w-20 opacity-70"
            style={{
              animation: 'float 5s ease-in-out 1s infinite',
              filter: 'drop-shadow(0 8px 20px rgba(59,130,246,0.5))'
            }}
          />
          {/* Ver rose en bas */}
          <img
            src="/images/mascot-worm.png"
            alt=""
            className="absolute right-48 bottom-2 w-24 opacity-60"
            style={{ animation: 'float 6s ease-in-out 2s infinite' }}
          />
        </div>

        {/* Contenu texte */}
        <div className="relative z-10 px-10 py-10 max-w-[560px]">
          <div className="inline-flex items-center gap-2 bg-violet-600/30 border border-violet-400/50 rounded-full px-3.5 py-1.5 text-[11.5px] text-violet-200 font-bold mb-5 backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 text-amber-400" fill="#FBBF24" />
            La plateforme des rêves — Rejoins-nous !
          </div>

          <h1 className="text-[42px] font-black text-white leading-[1.03] mb-4 tracking-tight">
            Bienvenue sur<br />
            <span className="text-white">Unity</span>
            <span className="grad-text">Sky</span>
            {profile?.username && (
              <span className="block text-[20px] font-semibold text-white/40 mt-1">
                {profile.username}
              </span>
            )}
          </h1>

          <p className="text-[15px] text-white/60 leading-relaxed mb-7 max-w-[400px]">
            La chance, la communauté, les cadeaux.<br />
            <span className="text-white/80 font-medium">Une seule mission : vous faire plaisir.</span>
          </p>

          <div className="flex gap-3 flex-wrap mb-8">
            <button
              onClick={() => router.push('/evenements')}
              className="btn-grad flex items-center gap-2 px-7 py-3 rounded-full text-[14px] font-bold shadow-[0_8px_30px_rgba(124,58,237,0.5)]">
              <Rocket className="w-4 h-4" /> Participer maintenant
            </button>
            <button
              onClick={() => router.push('/cadeaux')}
              className="flex items-center gap-2 px-7 py-3 rounded-full text-[14px] font-semibold border border-white/20 text-white bg-white/10 hover:bg-white/18 transition-all backdrop-blur-sm">
              <Gift className="w-4 h-4" /> Voir les cadeaux
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            {[
              { val: '24K+', label: 'Membres actifs' },
              { val: '€890K', label: 'Cadeaux offerts' },
              { val: '4.9★', label: 'Satisfaction' },
            ].map(s => (
              <div key={s.label}>
                <p className="text-[22px] font-black text-white leading-tight">{s.val}</p>
                <p className="text-[11px] text-white/40 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots slider */}
        <div className="absolute bottom-4 left-10 flex gap-1.5">
          {HERO_SLIDES.map((_, i) => (
            <div key={i}
              className="rounded-full transition-all duration-500"
              style={{ width: i === currentSlide ? 20 : 6, height: 6, background: i === currentSlide ? '#7C3AED' : 'rgba(255,255,255,0.3)' }} />
          ))}
        </div>
      </section>

      <div className="px-5 pb-10">

        {/* ═══════════════════════════════════════════
            PHRASE INSPIRANTE avec image cadeau
        ═══════════════════════════════════════════ */}
        <div className="relative rounded-3xl overflow-hidden mb-8 flex items-center min-h-[120px]">
          <img src="/images/gift-tag-foryou.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,rgba(124,58,237,0.92) 0%,rgba(236,72,153,0.75) 100%)' }} />
          <div className="relative z-10 px-10 py-8 flex items-center justify-between w-full">
            <div>
              <p className="text-[20px] font-black text-white leading-snug mb-1">
                Chaque Sky est une porte vers l'extraordinaire.
              </p>
              <p className="text-[13.5px] text-white/70">
                Des récompenses qui changent des vies, livrées avec amour.
              </p>
            </div>
            <button
              onClick={() => router.push('/evenements')}
              className="flex-shrink-0 ml-8 bg-white text-violet-700 font-bold px-6 py-2.5 rounded-full text-[13.5px] hover:bg-violet-50 transition-all flex items-center gap-2 shadow-lg">
              Commencer <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            CADEAUX POPULAIRES — Skies actifs
        ═══════════════════════════════════════════ */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[20px] font-extrabold text-gray-900 flex items-center gap-2">
            <Gift className="w-5 h-5 text-violet-600" />
            Cadeaux populaires
          </h2>
          <button
            onClick={() => router.push('/cadeaux')}
            className="text-[13px] text-violet-600 font-semibold border border-gray-200 px-4 py-1.5 rounded-full hover:border-violet-300 hover:bg-violet-50 transition-all flex items-center gap-1">
            Voir tout <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-56 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : skies.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {skies.slice(0, 4).map(sky => (
              <SkyCard key={sky.id} sky={sky}
                onParticipate={() => router.push(`/evenements`)} />
            ))}
          </div>
        ) : (
          /* Empty state avec image fête */
          <div className="relative rounded-3xl overflow-hidden mb-10 min-h-[200px] flex items-center justify-center">
            <img src="/images/pinata-party.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
            <div className="relative z-10 text-center py-14">
              <Gift className="w-14 h-14 text-violet-400 mx-auto mb-3" />
              <p className="font-bold text-gray-700 text-[18px] mb-1">Aucun Sky actif</p>
              <p className="text-gray-500 text-[14px]">De nouveaux cadeaux arrivent très bientôt !</p>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════
            L'UNIVERS UNITYSKY — 6 cartes dream
        ═══════════════════════════════════════════ */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[20px] font-extrabold text-gray-900 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            L'univers UnitySky
          </h2>
          <span className="text-[12px] text-gray-400 font-medium">Ce que tu peux gagner</span>
        </div>

        <div ref={dreamRef} className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {DREAM_CARDS.map((card, i) => (
            <div
              key={i}
              className="relative h-52 rounded-3xl overflow-hidden cursor-pointer group"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}>
              <img
                src={card.src}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0"
                style={{ background: `linear-gradient(180deg,transparent 20%,rgba(0,0,0,0.78) 100%)` }} />
              {/* Glow border on hover */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/20 transition-all duration-300" />

              {/* Tag */}
              <div className="absolute top-3 left-3">
                <span className="text-[10.5px] font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ background: card.color + 'cc', backdropFilter: 'blur(8px)' }}>
                  {card.tag}
                </span>
              </div>

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-extrabold text-[14.5px] leading-tight mb-1">
                  {card.title}
                </h3>
                <p className="text-white/65 text-[11.5px] italic leading-snug line-clamp-2">
                  {card.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ═══════════════════════════════════════════
            BANNIÈRE GAMING — avec vos images gaming
        ═══════════════════════════════════════════ */}
        <div className="relative rounded-3xl overflow-hidden mb-10 min-h-[180px] flex items-center">
          <img src="/images/gaming-keyboard.jpg" alt="Gaming" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg,rgba(0,0,0,0.85) 0%,rgba(124,58,237,0.6) 100%)' }} />
          <div className="relative z-10 px-10 py-8 flex items-center justify-between w-full">
            <div>
              <span className="text-[11px] text-violet-300 font-bold uppercase tracking-widest block mb-2">
                Sky Gaming
              </span>
              <h3 className="text-[22px] font-black text-white mb-2">
                Setup gamer ultime à gagner
              </h3>
              <p className="text-white/60 text-[13.5px]">
                Manette, clavier RGB, console — le pack complet pour les vrais.
              </p>
            </div>
            <div className="flex-shrink-0 ml-8 flex flex-col items-center gap-3">
              <img src="/images/gaming-controller.jpg" alt="Controller"
                className="w-24 h-24 object-cover rounded-2xl border-2 border-violet-400/50 shadow-[0_0_30px_rgba(124,58,237,0.5)]"
                style={{ animation: 'float 4s ease-in-out infinite' }} />
              <button
                onClick={() => router.push('/evenements')}
                className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-5 py-2 rounded-full text-[13px] transition-all">
                Voir ce Sky
              </button>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            TÉMOIGNAGES — 3 vrais gagnants
        ═══════════════════════════════════════════ */}
        <div className="mb-10">
          <h2 className="text-[20px] font-extrabold text-gray-900 mb-5 flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500" fill="#EC4899" />
            Ils ont gagné, ils témoignent
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <div key={i}
                className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-[11px] bg-violet-600 text-white px-2.5 py-1 rounded-full font-bold">
                      {t.reward}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[13.5px] text-gray-700 italic leading-relaxed mb-3">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-[11px] font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-gray-900">{t.name}</p>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 text-amber-400" fill="#FBBF24" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            BANNIÈRE FINALE — Appel à l'action
        ═══════════════════════════════════════════ */}
        <div className="relative rounded-3xl overflow-hidden min-h-[200px] flex items-center">
          <img src="/images/friends-sunset.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg,rgba(124,58,237,0.9) 0%,rgba(236,72,153,0.8) 100%)' }} />
          <Confetti count={20} />
          <div className="relative z-10 text-center w-full py-12 px-8">
            <img src="/images/mascot-monster.jpeg" alt="" className="w-20 h-20 rounded-2xl mx-auto mb-4 float-anim shadow-2xl" />
            <h3 className="text-[26px] font-black text-white mb-2">
              Prêt à tenter ta chance ?
            </h3>
            <p className="text-white/70 text-[14px] mb-6 max-w-md mx-auto">
              Des milliers de personnes participent chaque jour. Le prochain gagnant, c'est peut-être toi.
            </p>
            <button
              onClick={() => router.push('/evenements')}
              className="bg-white text-violet-700 font-black px-10 py-3.5 rounded-full text-[15px] hover:bg-violet-50 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.2)] inline-flex items-center gap-2">
              <Rocket className="w-5 h-5" /> Participer maintenant
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
