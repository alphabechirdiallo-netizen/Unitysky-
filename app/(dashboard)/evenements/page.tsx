'use client'
import { Calendar, Gift, Zap } from 'lucide-react'
import { useSkies } from '@/hooks/useSkies'
import { SkyCard } from '@/components/skies/SkyCard'
import { useRouter } from 'next/navigation'
import { Confetti } from '@/components/ui/Confetti'

export default function EvenementsPage() {
  const { skies, loading } = useSkies('active')
  const router = useRouter()

  return (
    <div className="page-enter">

      {/* ── Hero avec fond ballons ── */}
      <div className="relative mx-5 mt-5 mb-7 rounded-3xl overflow-hidden min-h-[200px] flex items-center"
        style={{ background: 'linear-gradient(135deg,#1a1a2e,#302b63,#24243e)' }}>
        <img src="/images/balloons.jpg" alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,rgba(15,12,41,0.88),rgba(124,58,237,0.6))' }} />
        <Confetti count={18} />

        <div className="relative z-10 px-10 py-10 flex items-center justify-between w-full">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 text-[11.5px] text-violet-200 font-bold mb-4 backdrop-blur-sm">
              <Zap className="w-3.5 h-3.5 text-amber-400" fill="#FBBF24" /> Skies en direct
            </div>
            <h1 className="text-[30px] font-black text-white mb-2">Événements en cours</h1>
            <p className="text-white/55 text-[14px] max-w-md">
              Rejoins un Sky avant qu'il disparaisse — chaque seconde compte !
            </p>
          </div>
          {/* Mascotte + cadeau */}
          <div className="hidden lg:flex items-end gap-3">
            <img src="/images/mascot-worm.png" alt=""
              className="w-28 object-contain float-anim opacity-80" />
            <img src="/images/gift-pink-gold.jpg" alt=""
              className="w-24 h-24 object-cover rounded-2xl border-2 border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
              style={{ animation: 'float 5s ease-in-out 1s infinite' }} />
          </div>
        </div>
      </div>

      <div className="px-5 pb-10">

        {/* ── Bandeau "Comment ça marche" ── */}
        <div className="grid grid-cols-3 gap-4 mb-7">
          {[
            { img: '/images/gift-tag-foryou.jpg', step: '1', title: 'Choisis ton Sky', sub: 'Parcours les cadeaux disponibles' },
            { img: '/images/pinata-party.jpg',    step: '2', title: 'Participe',       sub: 'Rejoins et complète les défis' },
            { img: '/images/gift-cart.jpg',       step: '3', title: 'Gagne !',         sub: 'Le système choisit le vainqueur' },
          ].map(s => (
            <div key={s.step} className="relative rounded-2xl overflow-hidden h-28 group">
              <img src={s.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 p-4 h-full flex flex-col justify-between">
                <span className="w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center text-white text-[12px] font-black">
                  {s.step}
                </span>
                <div>
                  <p className="text-white font-bold text-[13px]">{s.title}</p>
                  <p className="text-white/60 text-[11px]">{s.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Skies actifs ── */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-56 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : skies.length === 0 ? (
          <div className="relative rounded-3xl overflow-hidden min-h-[220px] flex items-center justify-center">
            <img src="/images/friends-sunset.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
            <div className="relative z-10 text-center py-16">
              <Gift className="w-14 h-14 text-violet-400 mx-auto mb-4" />
              <h3 className="font-bold text-gray-700 text-[18px] mb-2">Aucun Sky actif</h3>
              <p className="text-gray-400 text-[14px]">De nouveaux événements arrivent très bientôt !</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {skies.map(sky => (
              <SkyCard
                key={sky.id}
                sky={sky}
                onParticipate={() => router.push('/evenements')}
              />
            ))}
          </div>
        )}

        {/* ── Bannière Gaming ── */}
        <div className="relative rounded-3xl overflow-hidden mt-8 min-h-[160px] flex items-center">
          <img src="/images/gaming-keyboard.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(90deg,rgba(0,0,0,0.82) 0%,rgba(124,58,237,0.5) 100%)' }} />
          <div className="relative z-10 px-10 py-7 flex items-center justify-between w-full">
            <div>
              <p className="text-[11px] text-violet-300 font-bold uppercase tracking-widest mb-1">Prochainement</p>
              <h3 className="text-[20px] font-black text-white mb-1">Sky Gaming Ultimate</h3>
              <p className="text-white/55 text-[13px]">Manette, clavier RGB, console — le pack complet.</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 ml-6">
              <img src="/images/gaming-controller.jpg" alt=""
                className="w-20 h-20 object-cover rounded-2xl border border-violet-400/40 shadow-lg float-anim" />
              <div className="text-center">
                <p className="text-[11px] text-white/50 mb-1">Disponible bientôt</p>
                <button className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-4 py-2 rounded-full text-[13px] transition-all">
                  <Calendar className="w-3.5 h-3.5 inline mr-1" /> Rappel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
