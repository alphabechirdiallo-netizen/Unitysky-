'use client'
import { useState, useCallback, useEffect } from 'react'
import { User, Shield, Bell, Sliders, Camera, Save, Zap, CreditCard } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useXpHistory, useSubscription, useLevelConfigs } from '@/hooks/useParticipants'
import { LevelBadge, XPBar } from '@/components/ui/LevelBadge'
import { createClient } from '@/lib/supabase/client'

const TABS = [
  { id: 'profil',   label: 'Profil',        icon: User },
  { id: 'securite', label: 'Sécurité',       icon: Shield },
  { id: 'notifs',   label: 'Notifications',  icon: Bell },
  { id: 'prefs',    label: 'Préférences',    icon: Sliders },
]

const NOTIF_FIELDS = [
  { key: 'email_winner',     label: "Email — victoire d'un Sky" },
  { key: 'email_new_sky',    label: 'Email — nouveau Sky disponible' },
  { key: 'email_reminder',   label: 'Email — rappels' },
  { key: 'whatsapp_winner',  label: 'WhatsApp — victoire' },
  { key: 'whatsapp_new_sky', label: 'WhatsApp — nouveau Sky' },
  { key: 'push_enabled',     label: 'Notifications push' },
  { key: 'push_new_sky',     label: 'Push — nouveau Sky' },
  { key: 'push_winner',      label: 'Push — victoire' },
]

const XP_LABELS: Record<string, string> = {
  participation:       '+10 XP — Participation',
  first_participation: '+25 XP — Première participation',
  win:                 '+100 XP — Victoire !',
  challenge_correct:   '+5 XP — Bonne réponse',
  challenge_completed: '+20 XP — Défis complétés',
  daily_login:         '+5 XP — Connexion quotidienne',
  profile_complete:    '+15 XP — Profil complété',
  streak_bonus:        '+10 XP — Bonus consécutivité',
  admin_grant:         'XP accordé par admin',
}

export default function ComptePage() {
  const { profile, refreshProfile } = useAuth()
  const [tab, setTab] = useState('profil')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { transactions: xpHistory } = useXpHistory(profile?.id as any)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { subscription } = useSubscription(profile?.id as any)
  const levels = useLevelConfigs()
  const supabase = createClient()

  const [form, setForm] = useState({
    username: '', full_name: '', phone: '', whatsapp_number: '', country: '',
  })

  useEffect(() => {
    if (profile) {
      setForm({
        username: profile.username || '',
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        whatsapp_number: profile.whatsapp_number || '',
        country: profile.country || '',
      })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id])

  const updateForm = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }))

  const saveProfile = useCallback(async () => {
    if (!profile) return
    setSaving(true)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    await sb.from('profiles').update(form).eq('id', profile.id)
    await sb.rpc('check_profile_complete_xp', { p_user_id: profile.id })
    refreshProfile()
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }, [profile, form, supabase, refreshProfile])

  const saveNotifPrefs = useCallback(async (key: string, val: boolean) => {
    if (!profile) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    await sb.rpc('update_user_preferences', { p_notification_preferences: { [key]: val } })
    refreshProfile()
  }, [profile, supabase, refreshProfile])

  const notifPrefs = (profile?.notification_preferences as Record<string, boolean>) || {}
  const currentLv = levels.find((l: { level: number }) => l.level === profile?.level)
  const nextLv = levels.find((l: { level: number }) => l.level === (profile?.level ?? 0) + 1)

  if (!profile) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 animate-pulse" />
          <div className="h-5 bg-gray-100 rounded w-40 mx-auto animate-pulse" />
        </div>
      </div>
    )
  }

  const memberSince = profile.member_since || profile.created_at
  const xpProgress = nextLv
    ? Math.round(((profile.xp_points - (currentLv?.xp_required ?? 0)) /
        Math.max(1, nextLv.xp_required - (currentLv?.xp_required ?? 0))) * 100)
    : 100

  return (
    <div className="page-enter p-6">
      <h1 className="text-[22px] font-extrabold text-gray-900 mb-1">Mon compte</h1>
      <p className="text-[13.5px] text-gray-500 mb-5">
        Gère tes informations personnelles et tes préférences.
      </p>

      {/* Tabs */}
      <div className="flex gap-0 border-b-2 border-gray-100 mb-6">
        {TABS.map(t => {
          const Icon = t.icon
          const isActive = tab === t.id
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={[
                'flex items-center gap-1.5 px-5 py-2.5 text-[13.5px] font-semibold transition-all',
                'border-b-[2.5px] -mb-[2px]',
                isActive
                  ? 'text-violet-600 border-violet-600'
                  : 'text-gray-500 border-transparent hover:text-gray-700',
              ].join(' ')}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* ─── PROFIL ─── */}
      {tab === 'profil' && (
        <div className="max-w-2xl space-y-5">

          {/* Infos principales */}
          <div className="bg-white rounded-2xl border border-gray-100 p-7">
            {/* Avatar + level */}
            <div className="flex items-center gap-5 mb-7">
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-violet-200">
                  {profile.avatar_url
                    ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                    : (
                      <div className="w-full h-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-2xl font-black">
                        {(profile.username || 'U')[0]?.toUpperCase()}
                      </div>
                    )
                  }
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center border-2 border-white hover:bg-violet-700 transition-colors">
                  <Camera className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
              <div className="flex-1">
                <p className="text-[16px] font-bold text-gray-900">
                  {profile.username || profile.full_name}
                </p>
                <div className="flex items-center gap-2 mt-1 mb-2">
                  <LevelBadge level={profile.level} badge={currentLv?.badge_icon} size="md" />
                  <span className="text-[12px] text-gray-400">
                    {(profile.xp_points ?? 0).toLocaleString('fr-FR')} XP
                  </span>
                </div>
                <XPBar
                  xp={profile.xp_points ?? 0}
                  currentLevelXp={currentLv?.xp_required ?? 0}
                  nextLevelXp={nextLv?.xp_required ?? null}
                  pct={xpProgress}
                />
              </div>
            </div>

            {/* Champs */}
            <h3 className="text-[14px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">
              Informations personnelles
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {[
                { label: "Nom d'utilisateur", key: 'username',       ph: 'SkyPlayer' },
                { label: 'Nom complet',        key: 'full_name',      ph: 'Jean Dupont' },
                { label: 'Téléphone',          key: 'phone',          ph: '+33 6 12 34 56 78' },
                { label: 'WhatsApp',           key: 'whatsapp_number', ph: '+33 6 12 34 56 78' },
                { label: 'Pays',               key: 'country',        ph: 'France' },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                    {f.label}
                  </label>
                  <input
                    value={form[f.key as keyof typeof form]}
                    onChange={e => updateForm(f.key, e.target.value)}
                    placeholder={f.ph}
                    className="w-full border-[1.5px] border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] text-gray-800 outline-none focus:border-violet-400 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.08)] transition-all font-[Inter]"
                  />
                </div>
              ))}
              <div>
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                  Adresse e-mail
                </label>
                <p className="text-[13.5px] text-gray-700 py-2.5 px-3.5 bg-gray-50 rounded-xl border border-gray-100">
                  {profile.email}
                </p>
              </div>
            </div>

            {/* Stats + date */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 mb-6">
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Date d'inscription
                </p>
                <p className="text-[13.5px] text-gray-700">
                  {new Date(memberSince).toLocaleDateString('fr-FR', {
                    day: 'numeric', month: 'long', year: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  XP total gagné
                </p>
                <p className="text-[13.5px] text-gray-700 font-semibold">
                  {(profile.total_xp_earned ?? 0).toLocaleString('fr-FR')} XP
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { val: profile.total_participations ?? 0, label: 'Participations' },
                { val: profile.total_wins ?? 0,           label: 'Victoires' },
                { val: `Niv. ${profile.level}`,           label: currentLv?.label || '' },
              ].map(s => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-3.5 text-center">
                  <p className="text-[20px] font-black text-gray-900">{s.val}</p>
                  <p className="text-[11.5px] text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>

            <button
              onClick={saveProfile}
              disabled={saving}
              className={['w-full btn-grad py-3 rounded-xl text-[14px] font-bold flex items-center justify-center gap-2', saving ? 'opacity-70' : ''].join(' ')}
            >
              {saved ? '✓ Sauvegardé !' : saving ? 'Sauvegarde...' : (
                <><Save className="w-4 h-4" /> Sauvegarder les modifications</>
              )}
            </button>
          </div>

          {/* Historique XP — xp_transactions */}
          {xpHistory.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-[14px] font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" /> Historique XP récent
              </h3>
              <div className="space-y-0.5">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {xpHistory.slice(0, 8).map((tx: any) => (
                  <div key={tx.id} className="flex items-center justify-between py-2.5 border-b border-gray-50">
                    <div>
                      <p className="text-[13px] font-medium text-gray-700">
                        {XP_LABELS[tx.reason] || tx.reason}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {new Date(tx.created_at).toLocaleDateString('fr-FR')}
                        {tx.old_level !== tx.new_level && (
                          <span className="ml-2 text-violet-600 font-semibold">
                            ↑ Niveau {tx.old_level} → {tx.new_level}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className={['text-[13.5px] font-bold', tx.amount > 0 ? 'text-emerald-600' : 'text-red-500'].join(' ')}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Abonnement — subscriptions */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="text-[14px] font-bold text-gray-800 mb-4 flex items-center gap-2 pb-2 border-b border-gray-100">
              <CreditCard className="w-4 h-4 text-violet-600" /> Abonnement
            </h3>
            {subscription ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-emerald-700 text-[14px]">
                    Abonnement actif — Plan {subscription.plan}
                  </p>
                  <p className="text-[12.5px] text-emerald-600 mt-0.5">
                    Expire le {subscription.expires_at
                      ? new Date(subscription.expires_at).toLocaleDateString('fr-FR')
                      : '—'}
                  </p>
                </div>
                <span className="text-[11px] bg-emerald-100 text-emerald-700 border border-emerald-300 px-2.5 py-1 rounded-full font-bold">
                  ACTIF
                </span>
              </div>
            ) : (
              <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
                <p className="text-[13.5px] text-gray-600 mb-3">
                  Active ton abonnement pour accéder à tous les Skies.
                </p>
                <button className="btn-grad px-5 py-2 rounded-xl text-[13px] font-bold">
                  Activer l'abonnement
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── SÉCURITÉ ─── */}
      {tab === 'securite' && (
        <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 p-7">
          <h3 className="text-[14px] font-bold text-gray-800 mb-5 pb-2 border-b border-gray-100">
            Sécurité du compte
          </h3>
          <div className="space-y-5">
            {[
              {
                label: 'Mot de passe',
                sub: profile.last_password_changed_at
                  ? `Modifié le ${new Date(profile.last_password_changed_at).toLocaleDateString('fr-FR')}`
                  : 'Jamais modifié',
                action: 'Modifier',
                cls: 'bg-gray-100 border-gray-200 text-gray-700 hover:border-violet-300',
              },
              {
                label: 'Connexion Google',
                sub: 'Connecte ton compte Google pour un accès rapide.',
                action: 'Lié',
                cls: 'text-emerald-600 bg-emerald-50 border-emerald-200',
              },
              {
                label: 'Double authentification (2FA)',
                sub: 'Renforce la sécurité de ton compte.',
                action: 'Activer',
                cls: 'text-violet-700 bg-violet-50 border-violet-200',
              },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-50">
                <div>
                  <p className="text-[14px] font-semibold text-gray-800">{item.label}</p>
                  <p className="text-[12.5px] text-gray-400 mt-0.5">{item.sub}</p>
                </div>
                <button className={['border px-4 py-2 rounded-xl text-[13px] font-semibold transition-all', item.cls].join(' ')}>
                  {item.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── NOTIFICATIONS ─── */}
      {tab === 'notifs' && (
        <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 p-7">
          <h3 className="text-[14px] font-bold text-gray-800 mb-5 pb-2 border-b border-gray-100">
            Préférences de notifications
          </h3>
          <div className="space-y-1">
            {NOTIF_FIELDS.map(f => {
              const val = notifPrefs[f.key] ?? true
              return (
                <div key={f.key} className="flex items-center justify-between py-3.5 border-b border-gray-50">
                  <span className="text-[13.5px] text-gray-700 font-medium">{f.label}</span>
                  <button
                    onClick={() => saveNotifPrefs(f.key, !val)}
                    className={['relative w-10 h-6 rounded-full transition-all duration-200', val ? 'bg-violet-600' : 'bg-gray-200'].join(' ')}
                    role="switch"
                    aria-checked={val}
                  >
                    <span className={['absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200', val ? 'left-[18px]' : 'left-0.5'].join(' ')} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ─── PRÉFÉRENCES ─── */}
      {tab === 'prefs' && (
        <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 p-7">
          <h3 className="text-[14px] font-bold text-gray-800 mb-5 pb-2 border-b border-gray-100">
            Préférences
          </h3>
          <div className="space-y-5">
            <div>
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Langue
              </label>
              <select className="border-[1.5px] border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] text-gray-800 outline-none font-[Inter] focus:border-violet-400 transition-all">
                <option>Français</option>
                <option>English</option>
                <option>Español</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-3">
                Thème
              </label>
              <div className="flex gap-3">
                <button className="border-2 border-violet-500 bg-violet-50 text-violet-700 rounded-xl px-5 py-2.5 text-[13.5px] font-semibold">
                  ☀️ Clair
                </button>
                <button className="border-2 border-gray-200 text-gray-500 rounded-xl px-5 py-2.5 text-[13.5px] font-semibold hover:border-gray-300 transition-all">
                  🌙 Sombre
                </button>
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Fuseau horaire
              </label>
              <select
                className="border-[1.5px] border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] text-gray-800 outline-none font-[Inter] focus:border-violet-400 transition-all"
                defaultValue={(profile.preferences as Record<string, string>)?.timezone || 'Europe/Paris'}
              >
                <option value="Europe/Paris">Europe/Paris</option>
                <option value="Africa/Ouagadougou">Africa/Ouagadougou</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Asia/Tokyo">Asia/Tokyo</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
