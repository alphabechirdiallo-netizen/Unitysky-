'use client'
import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, User as UserIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { StarField } from '@/components/ui/StarField'

type Mode = 'login' | 'register' | 'forgot'

export default function LoginForm() {
  const [mode, setMode] = useState<Mode>('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPwd, setConfirmPwd] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [emailSent, setEmailSent] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async () => {
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Email ou mot de passe incorrect.')
    else router.push('/dashboard')
    setLoading(false)
  }

  const handleRegister = async () => {
    setError('')
    if (password !== confirmPwd) { setError('Les mots de passe ne correspondent pas.'); return }
    if (password.length < 6) { setError('Le mot de passe doit faire au moins 6 caractères.'); return }
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email, password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    })
    if (error) setError(error.message)
    else setEmailSent(true)
    setLoading(false)
  }

  const handleForgot = async () => {
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/reset-password`
    })
    if (error) setError(error.message)
    else setEmailSent(true)
    setLoading(false)
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` }
    })
  }

  // ─── Email verification screen ───
  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5 relative" style={{ background: 'var(--us-bg)' }}>
        <StarField count={30} />
        <div className="relative z-10 text-center max-w-xs scale-in us-card" style={{ padding: '40px 28px' }}>
          <div className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center float-anim"
            style={{ background: 'rgba(232,130,26,0.12)', border: '2px solid rgba(232,130,26,0.3)' }}>
            <Mail size={40} style={{ color: 'var(--us-orange)' }} />
          </div>
          <h2 className="text-[22px] font-extrabold mb-2" style={{ color: 'var(--us-text)' }}>Vérifie ton email</h2>
          <p className="text-[14px] mb-1" style={{ color: 'var(--us-text2)' }}>
            Nous avons envoyé un lien à
          </p>
          <p className="text-[14px] font-bold mb-6" style={{ color: 'var(--us-orange2)' }}>{email}</p>
          <button onClick={() => { setEmailSent(false); setMode('login') }} className="btn-us-ghost w-full">
            Retour à la connexion
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative lg:flex" style={{ background: 'var(--us-bg)' }}>

      {/* ═══ PANNEAU VISUEL (desktop uniquement) ═══ */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-1/2 relative overflow-hidden flex-col justify-between p-12 xl:p-16">
        <div className="absolute inset-0">
          <img src="/images/lamborghini-villa.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.35 }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(26,10,0,0.85) 0%, rgba(45,21,0,0.92) 50%, rgba(26,10,0,0.97) 100%)' }} />
        </div>
        <StarField count={35} />

        <div className="relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl overflow-hidden flex-shrink-0" style={{ border: '2px solid rgba(232,130,26,0.4)' }}>
              <img src="/images/mascot-monster.jpeg" alt="" className="w-full h-full object-cover" />
            </div>
            <span style={{ fontSize: 22, fontWeight: 900, color: 'var(--us-text)' }}>
              Unity<span className="grad-text">Sky</span>
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-md">
          <span className="us-badge us-badge-gold mb-5 inline-flex">⭐ +12 000 membres actifs</span>
          <h2 className="text-[34px] xl:text-[40px] font-black leading-[1.1] mb-4" style={{ color: 'var(--us-text)' }}>
            L'univers des rêves,<br />des <span className="shimmer-text">cadeaux</span><br />et des victoires.
          </h2>
          <p className="text-[15px] leading-relaxed mb-8" style={{ color: 'var(--us-text2)' }}>
            Participe, gagne et rejoins une communauté qui change de vie chaque semaine. La chance commence ici.
          </p>

          <div className="flex gap-3 mb-8">
            {[
              { val: '850+', label: 'Cadeaux offerts' },
              { val: '12K', label: 'Membres' },
              { val: '4.9★', label: 'Note moyenne' },
            ].map((s, i) => (
              <div key={i} className="us-stat-chip flex-1">
                <strong>{s.val}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            {['/images/lamborghini-pink.jpg', '/images/maldives.jpg', '/images/iphone-gold.jpg', '/images/trophy-winner.jpg'].map((src, i) => (
              <div key={i} className="flex-1 rounded-xl overflow-hidden us-event-card" style={{ height: 64, opacity: 0.85 }}>
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-[12px]" style={{ color: 'var(--us-text3)' }}>
          © {new Date().getFullYear()} UnitySky — Tous droits réservés
        </p>
      </div>

      {/* ═══ PANNEAU FORMULAIRE ═══ */}
      <div className="relative flex-1 flex items-center justify-center px-5 py-10 lg:px-12 min-h-screen lg:min-h-0">
        <div className="absolute inset-0 lg:hidden">
          <img src="/images/gift-open-magic.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.12 }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(26,10,0,0.5) 0%,rgba(26,10,0,0.97) 60%)' }} />
        </div>
        <StarField count={28} />

        <div className="relative z-10 w-full max-w-[400px]">

          {/* Logo mobile uniquement */}
          <div className="text-center mb-8 lg:hidden">
            <div className="flex items-center justify-center -space-x-3 mb-4">
              <img src="/images/mascot-monster.jpeg" alt="" className="w-16 h-16 rounded-2xl object-cover z-10 float-anim"
                style={{ border: '2px solid rgba(232,130,26,0.4)' }} />
              <img src="/images/mascot-heart.jpeg" alt="" className="w-12 h-12 rounded-2xl object-cover relative -top-3"
                style={{ border: '2px solid rgba(232,130,26,0.3)', animation: 'float 5s ease-in-out 0.5s infinite' }} />
            </div>
            <h1 className="text-[24px] font-black mb-1" style={{ color: 'var(--us-text)' }}>
              Unity<span className="grad-text">Sky</span>
            </h1>
            <p className="text-[12px]" style={{ color: 'var(--us-text3)' }}>
              L'univers des rêves, des cadeaux et des victoires
            </p>
          </div>

          {/* Carte formulaire */}
          <div className="us-card" style={{ padding: '32px 28px' }}>

            {/* Switch Connexion / Inscription (pas affiché en mode forgot) */}
            {mode !== 'forgot' && (
              <div className="us-tabs mb-7">
                <button type="button" className={`us-tab ${mode === 'login' ? 'active' : ''}`}
                  onClick={() => { setMode('login'); setError('') }}>
                  Connexion
                </button>
                <button type="button" className={`us-tab ${mode === 'register' ? 'active' : ''}`}
                  onClick={() => { setMode('register'); setError('') }}>
                  Inscription
                </button>
              </div>
            )}

            {/* Title */}
            <h2 className="text-[21px] font-extrabold mb-1.5" style={{ color: 'var(--us-text)' }}>
              {mode === 'login' ? 'Bienvenue !' : mode === 'register' ? 'Créer un compte' : 'Mot de passe oublié ?'}
            </h2>
            <p className="text-[13.5px] mb-6" style={{ color: 'var(--us-text3)' }}>
              {mode === 'login' && 'Connectez-vous pour entrer dans la fête.'}
              {mode === 'register' && 'Rejoignez l\'aventure UnitySky.'}
              {mode === 'forgot' && 'Pas d\'inquiétude, ça arrive à tous.'}
            </p>

            {error && (
              <div className="mb-4 px-4 py-3 rounded-xl text-[13px] font-medium"
                style={{ background: 'rgba(232,70,70,0.12)', color: '#FF8585', border: '1px solid rgba(232,70,70,0.25)' }}>
                {error}
              </div>
            )}

            <div className="space-y-3.5">
              {mode === 'register' && (
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>
                    Nom complet
                  </label>
                  <div className="flex items-center us-input" style={{ paddingTop: 0, paddingBottom: 0 }}>
                    <UserIcon size={16} style={{ color: 'var(--us-text3)' }} className="flex-shrink-0" />
                    <input value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Sarah Martin"
                      className="flex-1 bg-transparent outline-none px-3 py-3.5" style={{ color: 'var(--us-text)', fontSize: 14 }} />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>
                  Email
                </label>
                <div className="flex items-center us-input" style={{ paddingTop: 0, paddingBottom: 0 }}>
                  <Mail size={16} style={{ color: 'var(--us-text3)' }} className="flex-shrink-0" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vous@email.com"
                    className="flex-1 bg-transparent outline-none px-3 py-3.5" style={{ color: 'var(--us-text)', fontSize: 14 }} />
                </div>
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>
                    Mot de passe
                  </label>
                  <div className="flex items-center us-input" style={{ paddingTop: 0, paddingBottom: 0 }}>
                    <Lock size={16} style={{ color: 'var(--us-text3)' }} className="flex-shrink-0" />
                    <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••" className="flex-1 bg-transparent outline-none px-3 py-3.5" style={{ color: 'var(--us-text)', fontSize: 14 }}
                      onKeyDown={e => e.key === 'Enter' && mode === 'login' && handleLogin()} />
                    <button type="button" onClick={() => setShowPwd(!showPwd)}>
                      {showPwd ? <EyeOff size={16} style={{ color: 'var(--us-text3)' }} /> : <Eye size={16} style={{ color: 'var(--us-text3)' }} />}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'register' && (
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>
                    Confirmer le mot de passe
                  </label>
                  <div className="flex items-center us-input" style={{ paddingTop: 0, paddingBottom: 0 }}>
                    <Lock size={16} style={{ color: 'var(--us-text3)' }} className="flex-shrink-0" />
                    <input type={showPwd ? 'text' : 'password'} value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)}
                      placeholder="••••••••" className="flex-1 bg-transparent outline-none px-3 py-3.5" style={{ color: 'var(--us-text)', fontSize: 14 }} />
                  </div>
                </div>
              )}

              {mode === 'login' && (
                <div className="flex justify-end">
                  <button onClick={() => { setMode('forgot'); setError('') }}
                    className="text-[12.5px] font-semibold" style={{ color: 'var(--us-orange2)' }}>
                    Mot de passe oublié ?
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={mode === 'login' ? handleLogin : mode === 'register' ? handleRegister : handleForgot}
              disabled={loading || !email || (mode !== 'forgot' && !password)}
              className="btn-us w-full mt-6"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Chargement...' : mode === 'login' ? 'Se connecter' : mode === 'register' ? 'S\'inscrire' : 'Envoyer le lien'}
            </button>

            {mode !== 'forgot' && (
              <>
                <div className="relative text-center my-5 text-[12px]" style={{ color: 'var(--us-text3)' }}>
                  <span style={{ position: 'relative', zIndex: 1, background: 'linear-gradient(180deg, rgba(45,21,0,0.001), rgba(45,21,0,0.001))', backdropFilter: 'blur(2px)', padding: '0 12px' }}>ou continuer avec</span>
                  <div className="absolute top-1/2 left-0 right-0 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
                </div>

                <button onClick={handleGoogle} className="btn-us-ghost w-full flex items-center justify-center gap-2.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Google
                </button>
              </>
            )}

            <p className="text-center text-[13px] mt-7" style={{ color: 'var(--us-text3)' }}>
              {mode === 'login' && (
                <>Pas encore de compte ? <button onClick={() => { setMode('register'); setError('') }} className="font-bold" style={{ color: 'var(--us-orange2)' }}>S'inscrire</button></>
              )}
              {mode === 'register' && (
                <>Déjà un compte ? <button onClick={() => { setMode('login'); setError('') }} className="font-bold" style={{ color: 'var(--us-orange2)' }}>Se connecter</button></>
              )}
              {mode === 'forgot' && (
                <button onClick={() => { setMode('login'); setError('') }} className="font-bold" style={{ color: 'var(--us-orange2)' }}>← Retour à la connexion</button>
              )}
            </p>
          </div>

          {/* Dream strip mobile uniquement */}
          <div className="flex gap-2 mt-6 lg:hidden">
            {['/images/lamborghini-pink.jpg', '/images/maldives.jpg', '/images/iphone-gold.jpg'].map((src, i) => (
              <div key={i} className="flex-1 h-14 rounded-xl overflow-hidden" style={{ opacity: 0.6 }}>
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
