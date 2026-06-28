'use client'
import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, Star } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Confetti } from '@/components/ui/Confetti'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [remember, setRemember] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError('Email ou mot de passe incorrect.')
      else router.push('/dashboard')
    } else {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` }
      })
      if (error) setError(error.message)
      else setError('Vérifie ta boîte email pour confirmer ton inscription !')
    }
    setLoading(false)
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` }
    })
  }

  return (
    <div className="min-h-screen w-full flex">

      {/* ── COLONNE GAUCHE : image & ambiance ── */}
      <div className="hidden lg:flex flex-col flex-1 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#0f0c29 0%,#302b63 60%,#1a1a2e 100%)' }}>

        {/* Fond ballons */}
        <div className="absolute inset-0">
          <img src="/images/balloons.jpg" alt="" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,rgba(15,12,41,0.85),rgba(124,58,237,0.6))' }} />

        {/* Confettis */}
        <Confetti count={25} />

        {/* Contenu gauche */}
        <div className="relative z-10 flex flex-col h-full px-12 py-10">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-auto">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center">
              <span className="text-white text-[16px]">🎁</span>
            </div>
            <span className="text-[20px] font-black text-white">
              Unity<span className="grad-text">Sky</span>
            </span>
          </div>

          {/* Mascottes centrales */}
          <div className="flex flex-col items-center justify-center flex-1 gap-6">
            {/* Monstre jaune principal */}
            <div className="relative">
              <img
                src="/images/mascot-monster.jpeg"
                alt="Mascotte UnitySky"
                className="w-56 h-56 object-cover rounded-3xl shadow-[0_30px_80px_rgba(124,58,237,0.5)] float-anim"
              />
              {/* Cœur bleu en haut droite */}
              <img
                src="/images/mascot-heart.jpeg"
                alt=""
                className="absolute -top-6 -right-8 w-20 h-20 object-cover rounded-2xl shadow-lg"
                style={{ animation: 'float 5s ease-in-out 1.5s infinite' }}
              />
              {/* Ver rose en bas gauche */}
              <img
                src="/images/mascot-worm.png"
                alt=""
                className="absolute -bottom-4 -left-8 w-20 object-contain"
                style={{ animation: 'float 6s ease-in-out 0.5s infinite' }}
              />
            </div>

            {/* Texte inspirant */}
            <div className="text-center max-w-xs">
              <h2 className="text-[28px] font-black text-white leading-tight mb-3">
                Ta chance t'attend<br />
                <span className="grad-text">juste là.</span>
              </h2>
              <p className="text-white/55 text-[14px] leading-relaxed">
                Des milliers de cadeaux à gagner chaque jour. Des voitures. Des voyages. Des abonnements. Tout ça, pour toi.
              </p>
            </div>

            {/* Badges stats */}
            <div className="flex gap-3">
              {[
                { val: '24K+', label: 'Membres' },
                { val: '€890K', label: 'Offerts' },
                { val: '4.9★', label: 'Note' },
              ].map(s => (
                <div key={s.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-center">
                  <p className="text-[18px] font-black text-white">{s.val}</p>
                  <p className="text-[10.5px] text-white/50">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Images dream en bas */}
          <div className="flex gap-3 mt-auto pt-6">
            {[
              '/images/ferrari-red.jpg',
              '/images/petra-travel.jpg',
              '/images/gift-pink-gold.jpg',
            ].map((src, i) => (
              <div key={i} className="flex-1 h-20 rounded-2xl overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <p className="text-center text-[11px] text-white/30 mt-3">
            Ferrari · Petra · Cadeaux — tout ça vous attend sur UnitySky
          </p>
        </div>
      </div>

      {/* ── COLONNE DROITE : formulaire ── */}
      <div className="w-full lg:w-[440px] flex items-center justify-center bg-white px-8 py-10 relative">

        {/* Fond décoratif subtil */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-violet-50" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-pink-50" />
        </div>

        <div className="w-full max-w-sm relative">

          {/* Logo mobile only */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center">
              <span className="text-white text-[14px]">🎁</span>
            </div>
            <span className="text-[18px] font-black text-gray-900">
              Unity<span className="grad-text">Sky</span>
            </span>
          </div>

          {/* Mascotte mobile */}
          <div className="lg:hidden mb-5 text-center">
            <img src="/images/mascot-monster.jpeg" alt=""
              className="w-20 h-20 object-cover rounded-2xl mx-auto shadow-lg float-anim" />
          </div>

          {/* Titre */}
          <h1 className="text-[28px] font-black text-gray-900 mb-1">
            {mode === 'login' ? 'Connecte-toi' : 'Rejoins-nous'}
          </h1>
          <p className="text-[14px] text-gray-500 mb-7">
            {mode === 'login'
              ? 'Bienvenue ! Connecte-toi pour rejoindre la fête.'
              : 'Crée ton compte et commence à gagner dès aujourd\'hui !'}
          </p>

          {/* Error / success */}
          {error && (
            <div className={['mb-5 px-4 py-3 rounded-2xl text-[13px] font-medium border',
              error.includes('Vérif')
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-red-50 text-red-600 border-red-200'
            ].join(' ')}>
              {error}
            </div>
          )}

          {/* Email */}
          <div className="mb-4">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
              Adresse e-mail
            </label>
            <div className="flex items-center border-[1.5px] border-gray-200 rounded-2xl px-4 py-0.5 focus-within:border-violet-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.1)] transition-all">
              <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="ton.email@exemple.com"
                className="flex-1 px-3 py-3 text-[13.5px] text-gray-800 outline-none bg-transparent placeholder-gray-300 font-[Inter]"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
              Mot de passe
            </label>
            <div className="flex items-center border-[1.5px] border-gray-200 rounded-2xl px-4 py-0.5 focus-within:border-violet-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.1)] transition-all">
              <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="flex-1 px-3 py-3 text-[13.5px] text-gray-800 outline-none bg-transparent placeholder-gray-300 font-[Inter]"
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)}
                className="text-gray-400 hover:text-gray-600 transition-colors">
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === 'login' && (
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded accent-violet-600" />
                <span className="text-[13px] text-gray-600">Se souvenir de moi</span>
              </label>
              <button className="text-[13px] text-violet-600 font-semibold hover:underline">
                Mot de passe oublié ?
              </button>
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading || !email || !password}
            className={['w-full btn-grad py-3.5 rounded-2xl text-[14.5px] font-bold mb-5 transition-all',
              loading || !email || !password ? 'opacity-60 cursor-not-allowed' : ''
            ].join(' ')}>
            {loading ? 'Chargement...' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
          </button>

          {/* OR */}
          <div className="relative text-center text-[12.5px] text-gray-400 mb-5
            before:content-[''] before:absolute before:top-1/2 before:left-0 before:w-[38%] before:h-px before:bg-gray-200
            after:content-[''] after:absolute after:top-1/2 after:right-0 after:w-[38%] after:h-px after:bg-gray-200">
            ou continuer avec
          </div>

          {/* Google OAuth */}
          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3 border-[1.5px] border-gray-200 rounded-2xl py-3 text-[13.5px] font-semibold text-gray-700 hover:border-violet-300 hover:bg-violet-50/50 transition-all mb-6">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continuer avec Google
          </button>

          {/* Switch mode */}
          <p className="text-center text-[13.5px] text-gray-500">
            {mode === 'login' ? "Pas encore de compte ? " : "Déjà un compte ? "}
            <button
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
              className="text-violet-600 font-bold hover:underline">
              {mode === 'login' ? 'Créer un compte' : 'Se connecter'}
            </button>
          </p>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-gray-100">
            {[
              { icon: '🔒', label: 'Sécurisé SSL' },
              { icon: '⚡', label: 'Gratuit' },
              { icon: '🎁', label: 'Cadeaux réels' },
            ].map(b => (
              <div key={b.label} className="flex items-center gap-1.5 text-[11.5px] text-gray-400">
                <span>{b.icon}</span>
                <span className="font-medium">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
