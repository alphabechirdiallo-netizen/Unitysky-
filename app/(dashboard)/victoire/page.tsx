'use client'
import { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Share2, Home, Trophy } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { VictoryConfetti } from '@/components/ui/VictoryConfetti'
import { StarField } from '@/components/ui/StarField'

function VictoireContent() {
  const params = useSearchParams()
  const router = useRouter()
  const winnerId = params.get('id')
  const [winner, setWinner] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!winnerId) { setLoading(false); return }
    const sb = supabase as any
    sb.from('winners')
      .select(`*, profiles:user_id (username, full_name, avatar_url), skies:sky_id (title, reward_description, cover_image_url, reward_value)`)
      .eq('id', winnerId)
      .single()
      .then(({ data }: { data: any }) => { setWinner(data); setLoading(false) })
  }, [winnerId])

  const handleShare = async () => {
    const text = `J'ai gagné ${winner?.skies?.reward_description || 'un cadeau'} sur UnitySky ! 🎉`
    if (navigator.share) {
      try { await navigator.share({ title: 'UnitySky — Victoire !', text, url: window.location.origin }) } catch {}
    } else {
      navigator.clipboard.writeText(text)
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--us-bg)' }}>
      <div className="w-10 h-10 rounded-full animate-spin" style={{ border: '3px solid rgba(232,130,26,0.2)', borderTopColor: 'var(--us-orange)' }} />
    </div>
  }

  if (!winner) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{ background: 'var(--us-bg)' }}>
        <Trophy size={48} style={{ color: 'rgba(245,200,66,0.3)', marginBottom: 16 }} />
        <p className="text-[15px] font-bold mb-4" style={{ color: 'var(--us-text2)' }}>Aucune victoire trouvée</p>
        <button onClick={() => router.push('/dashboard')} className="btn-us">Retour à l'accueil</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(180deg,#3D2000 0%,#1A0A00 70%)' }}>
      <VictoryConfetti active={true} />
      <StarField count={60} />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-10 text-center">
        <div className="scale-in">
          <p className="text-[14px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--us-gold)' }}>
            🎉 Félicitations !
          </p>
          <h1 className="text-[32px] font-black leading-tight mb-1" style={{ color: 'var(--us-text)' }}>
            Vous avez gagné
          </h1>
          <h2 className="text-[26px] font-black shimmer-text mb-6">
            {winner.skies?.reward_description || winner.skies?.title}
          </h2>
        </div>

        {/* Image récompense */}
        {winner.skies?.cover_image_url && (
          <div className="w-full max-w-xs rounded-3xl overflow-hidden mb-6 scale-in"
            style={{ boxShadow: '0 20px 60px rgba(232,130,26,0.4)', border: '2px solid rgba(232,130,26,0.4)' }}>
            <img src={winner.skies.cover_image_url} alt="" className="w-full h-48 object-cover" />
          </div>
        )}

        {/* Winner info */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-10 h-10 rounded-full overflow-hidden" style={{ border: '2px solid var(--us-gold)' }}>
            {winner.profiles?.avatar_url
              ? <img src={winner.profiles.avatar_url} alt="" className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center text-white font-bold" style={{ background: 'var(--us-grad)' }}>
                  {(winner.profiles?.username || 'U')[0]}
                </div>}
          </div>
          <p className="font-bold text-[15px]" style={{ color: 'var(--us-text)' }}>{winner.profiles?.username || 'Gagnant UnitySky'}</p>
        </div>

        {/* CTAs */}
        <div className="w-full max-w-xs space-y-3">
          <button onClick={handleShare} className="btn-us w-full flex items-center justify-center gap-2">
            <Share2 size={16} /> Partager ma victoire
          </button>
          <button onClick={() => router.push('/dashboard')} className="btn-us-ghost w-full flex items-center justify-center gap-2">
            <Home size={16} /> Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  )
}

export default function VictoirePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--us-bg)' }}>
        <div className="w-10 h-10 rounded-full animate-spin" style={{ border: '3px solid rgba(232,130,26,0.2)', borderTopColor: 'var(--us-orange)' }} />
      </div>
    }>
      <VictoireContent />
    </Suspense>
  )
}
