'use client'
import { useState, useCallback, useEffect } from 'react'
import {
  User, Trophy, Ticket, CreditCard, Users as UsersIcon, Share2,
  ChevronRight, Camera, Save, LogOut, Shield, Bell, Sliders
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useXpHistory, useSubscription, useLevelConfigs } from '@/hooks/useParticipants'
import { createClient } from '@/lib/supabase/client'
import { StarField } from '@/components/ui/StarField'
import { useRouter } from 'next/navigation'

type Panel = 'menu' | 'edit' | 'security' | 'notifs' | 'prefs' | 'subscription' | 'history' | 'tickets' | 'referral'

const NOTIF_FIELDS = [
  { key: 'email_winner', label: 'Email — victoire' },
  { key: 'email_new_sky', label: 'Email — nouveau Sky' },
  { key: 'push_enabled', label: 'Notifications push' },
  { key: 'whatsapp_winner', label: 'WhatsApp — victoire' },
]

export default function ComptePage() {
  const { profile, refreshProfile, signOut } = useAuth()
  const [panel, setPanel] = useState<Panel>('menu')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const { transactions } = useXpHistory(profile?.id as any)
  const { subscription } = useSubscription(profile?.id as any)
  const levels = useLevelConfigs()
  const supabase = createClient()
  const router = useRouter()

  const [form, setForm] = useState({ username: '', full_name: '', phone: '', whatsapp_number: '', country: '' })

  useEffect(() => {
    if (profile) setForm({
      username: profile.username || '', full_name: profile.full_name || '',
      phone: profile.phone || '', whatsapp_number: profile.whatsapp_number || '', country: profile.country || '',
    })
  }, [profile?.id])

  const saveProfile = useCallback(async () => {
    if (!profile) return
    setSaving(true)
    const sb = supabase as any
    await sb.from('profiles').update(form).eq('id', profile.id)
    await sb.rpc('check_profile_complete_xp', { p_user_id: profile.id })
    refreshProfile()
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }, [profile, form])

  const saveNotif = useCallback(async (key: string, val: boolean) => {
    const sb = supabase as any
    await sb.rpc('update_user_preferences', { p_notification_preferences: { [key]: val } })
    refreshProfile()
  }, [])

  if (!profile) {
    return <div className="us-main flex items-center justify-center" style={{ minHeight: '60vh' }}>
      <div className="w-10 h-10 rounded-full animate-spin" style={{ border: '3px solid rgba(232,130,26,0.2)', borderTopColor: 'var(--us-orange)' }} />
    </div>
  }

  const currentLv = levels.find((l: any) => l.level === profile.level)
  const nextLv = levels.find((l: any) => l.level === (profile.level ?? 0) + 1)
  const xpProgress = nextLv ? Math.round(((profile.xp_points - (currentLv?.xp_required??0)) / Math.max(1, nextLv.xp_required - (currentLv?.xp_required??0))) * 100) : 100
  const notifPrefs = (profile.notification_preferences as Record<string, boolean>) || {}

  // ═══ SOUS-PAGE: MENU PRINCIPAL ═══
  if (panel === 'menu') {
    return (
      <div className="us-main">
        {/* Header profile */}
        <div className="relative" style={{ minHeight: 200, background: 'linear-gradient(135deg,#3D2000,#1A0A00)' }}>
          <img src="/images/confetti-party.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.15 }} />
          <StarField count={20} />
          <div className="relative z-10 px-5 pt-7 pb-6 text-center">
            <div className="relative inline-block mb-3">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto" style={{ border: '3px solid var(--us-orange)', boxShadow: '0 0 30px rgba(232,130,26,0.4)' }}>
                {profile.avatar_url
                  ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center text-white text-[28px] font-black" style={{ background: 'var(--us-grad)' }}>
                      {(profile.username || 'U')[0]?.toUpperCase()}
                    </div>}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'var(--us-grad)', border: '2px solid var(--us-bg)' }}>
                <Camera size={14} color="white" />
              </button>
            </div>
            <h2 className="text-[19px] font-extrabold mb-0.5" style={{ color: 'var(--us-text)' }}>{profile.username || profile.full_name}</h2>
            <p className="text-[12px] mb-3" style={{ color: 'var(--us-text3)' }}>
              Inscrit le {new Date(profile.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            <div className="max-w-[200px] mx-auto mb-1">
              <div className="flex justify-between text-[10.5px] mb-1" style={{ color: 'var(--us-text3)' }}>
                <span>Niveau {profile.level}</span>
                <span>{xpProgress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                <div className="h-full rounded-full" style={{ width: `${xpProgress}%`, background: 'var(--us-grad-gold)' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-3 relative z-10">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            <div className="us-stat-chip"><strong>{profile.total_participations ?? 0}</strong><span>Participations</span></div>
            <div className="us-stat-chip"><strong style={{ color: 'var(--us-gold)' }}>{profile.total_wins ?? 0}</strong><span>Victoires</span></div>
            <div className="us-stat-chip"><strong>{(profile.xp_points ?? 0).toLocaleString('fr-FR')}</strong><span>Cadeaux gagnés</span></div>
          </div>

          {/* Menu */}
          <div className="us-card-warm p-4">
            {[
              { icon: User,         label: 'Mes informations',       panel: 'edit' as Panel },
              { icon: Trophy,       label: 'Historique des gains',    panel: 'history' as Panel },
              { icon: Ticket,       label: 'Mes tickets',             panel: 'tickets' as Panel },
              { icon: CreditCard,   label: 'Mes abonnements',         panel: 'subscription' as Panel },
              { icon: Share2,       label: 'Parrainage',              panel: 'referral' as Panel },
              { icon: Shield,       label: 'Sécurité',                panel: 'security' as Panel },
              { icon: Bell,         label: 'Notifications',           panel: 'notifs' as Panel },
              { icon: Sliders,      label: 'Préférences',             panel: 'prefs' as Panel },
            ].map(item => (
              <div key={item.label} className="us-menu-item" onClick={() => setPanel(item.panel)}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(232,130,26,0.12)' }}>
                    <item.icon size={16} style={{ color: 'var(--us-orange2)' }} />
                  </div>
                  <span className="text-[14px] font-medium" style={{ color: 'var(--us-text)' }}>{item.label}</span>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--us-text3)' }} />
              </div>
            ))}
          </div>

          <button onClick={signOut} className="btn-us-ghost w-full mt-4 mb-6 flex items-center justify-center gap-2"
            style={{ color: '#FF6B6B', borderColor: 'rgba(232,70,70,0.25)' }}>
            <LogOut size={15} /> Déconnexion
          </button>
        </div>
      </div>
    )
  }

  // ═══ HEADER COMMUN SOUS-PAGES ═══
  const SubHeader = ({ title }: { title: string }) => (
    <div className="us-topbar" style={{ position: 'sticky' }}>
      <button onClick={() => setPanel('menu')} className="flex items-center gap-2">
        <ChevronRight size={20} style={{ transform: 'rotate(180deg)', color: 'var(--us-text)' }} />
        <span className="font-bold text-[16px]" style={{ color: 'var(--us-text)' }}>{title}</span>
      </button>
    </div>
  )

  // ═══ EDIT PROFILE ═══
  if (panel === 'edit') return (
    <div className="us-main">
      <SubHeader title="Mes informations" />
      <div className="px-4 pt-5 space-y-3.5">
        {[
          { label: "Nom d'utilisateur", key: 'username' },
          { label: 'Nom complet', key: 'full_name' },
          { label: 'Téléphone', key: 'phone' },
          { label: 'WhatsApp', key: 'whatsapp_number' },
          { label: 'Pays', key: 'country' },
        ].map(f => (
          <div key={f.key}>
            <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>{f.label}</label>
            <input value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              className="us-input" />
          </div>
        ))}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>Email</label>
          <p className="us-input" style={{ color: 'var(--us-text3)', display: 'flex', alignItems: 'center' }}>{profile.email}</p>
        </div>
        <button onClick={saveProfile} disabled={saving} className="btn-us w-full mt-2">
          {saved ? '✓ Sauvegardé' : saving ? 'Sauvegarde...' : <><Save size={15} className="inline mr-1.5" /> Sauvegarder</>}
        </button>
      </div>
    </div>
  )

  // ═══ HISTORY ═══
  if (panel === 'history') return (
    <div className="us-main">
      <SubHeader title="Historique des gains" />
      <div className="px-4 pt-5 space-y-2">
        {transactions.length === 0 ? (
          <p className="text-center py-10 text-[13px]" style={{ color: 'var(--us-text3)' }}>Aucun historique pour le moment.</p>
        ) : transactions.map((tx: any) => (
          <div key={tx.id} className="us-card-warm p-3 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-semibold" style={{ color: 'var(--us-text)' }}>{tx.reason.replace(/_/g, ' ')}</p>
              <p className="text-[11px]" style={{ color: 'var(--us-text3)' }}>{new Date(tx.created_at).toLocaleDateString('fr-FR')}</p>
            </div>
            <span className="font-bold text-[14px]" style={{ color: tx.amount > 0 ? '#2ECC71' : '#FF6B6B' }}>
              {tx.amount > 0 ? '+' : ''}{tx.amount} XP
            </span>
          </div>
        ))}
      </div>
    </div>
  )

  // ═══ TICKETS ═══
  if (panel === 'tickets') return (
    <div className="us-main">
      <SubHeader title="Mes tickets" />
      <div className="px-4 pt-5">
        <div className="us-card-warm p-5 text-center mb-4">
          <Ticket size={36} style={{ color: 'var(--us-orange)', margin: '0 auto 10px' }} />
          <p className="text-[28px] font-black" style={{ color: 'var(--us-text)' }}>{profile.total_participations ?? 0}</p>
          <p className="text-[12.5px]" style={{ color: 'var(--us-text3)' }}>Tickets utilisés</p>
        </div>
        <p className="text-[12.5px] text-center" style={{ color: 'var(--us-text3)' }}>
          Chaque participation à un Sky utilise un ticket gratuit.
        </p>
      </div>
    </div>
  )

  // ═══ SUBSCRIPTION ═══
  if (panel === 'subscription') return (
    <div className="us-main">
      <SubHeader title="Mes abonnements" />
      <div className="px-4 pt-5">
        {subscription ? (
          <div className="us-card-warm p-5">
            <p className="font-bold text-[15px] mb-1" style={{ color: 'var(--us-text)' }}>Plan {subscription.plan}</p>
            <p className="text-[12.5px]" style={{ color: 'var(--us-text3)' }}>
              Expire le {subscription.expires_at ? new Date(subscription.expires_at).toLocaleDateString('fr-FR') : '—'}
            </p>
            <span className="us-badge us-badge-green mt-2 inline-flex">Actif</span>
          </div>
        ) : (
          <div className="us-card-warm p-5 text-center">
            <p className="text-[14px] mb-4" style={{ color: 'var(--us-text2)' }}>Aucun abonnement actif</p>
            <button className="btn-us w-full">Découvrir les offres</button>
          </div>
        )}
      </div>
    </div>
  )

  // ═══ REFERRAL ═══
  if (panel === 'referral') return (
    <div className="us-main">
      <SubHeader title="Parrainage" />
      <div className="px-4 pt-5 text-center">
        <UsersIcon size={44} style={{ color: 'var(--us-orange)', margin: '0 auto 14px' }} />
        <p className="font-bold text-[16px] mb-1" style={{ color: 'var(--us-text)' }}>Invite tes amis</p>
        <p className="text-[13px] mb-5" style={{ color: 'var(--us-text3)' }}>Gagne 50 XP pour chaque ami qui rejoint UnitySky</p>
        <div className="us-card-warm p-3 flex items-center justify-between mb-4">
          <code className="text-[13px] font-mono" style={{ color: 'var(--us-orange2)' }}>UNITYSKY-{profile.id.slice(0,8).toUpperCase()}</code>
          <button className="btn-us-ghost" style={{ padding: '6px 14px', fontSize: 12 }}>Copier</button>
        </div>
        <button className="btn-us w-full"><Share2 size={15} className="inline mr-1.5" /> Partager mon lien</button>
      </div>
    </div>
  )

  // ═══ SECURITY ═══
  if (panel === 'security') return (
    <div className="us-main">
      <SubHeader title="Sécurité" />
      <div className="px-4 pt-5">
        <div className="us-card-warm p-4">
          <div className="us-menu-item">
            <span className="text-[14px]" style={{ color: 'var(--us-text)' }}>Mot de passe</span>
            <button className="text-[12.5px] font-semibold" style={{ color: 'var(--us-orange2)' }}>Modifier</button>
          </div>
          <div className="us-menu-item">
            <span className="text-[14px]" style={{ color: 'var(--us-text)' }}>Connexion Google</span>
            <span className="us-badge us-badge-green">Liée</span>
          </div>
        </div>
      </div>
    </div>
  )

  // ═══ NOTIFS ═══
  if (panel === 'notifs') return (
    <div className="us-main">
      <SubHeader title="Notifications" />
      <div className="px-4 pt-5">
        <div className="us-card-warm p-4">
          {NOTIF_FIELDS.map(f => {
            const val = notifPrefs[f.key] ?? true
            return (
              <div key={f.key} className="us-menu-item">
                <span className="text-[14px]" style={{ color: 'var(--us-text)' }}>{f.label}</span>
                <label className="us-toggle">
                  <input type="checkbox" checked={val} onChange={() => saveNotif(f.key, !val)} />
                  <span className="us-toggle-slider" />
                </label>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )

  // ═══ PREFS ═══
  if (panel === 'prefs') return (
    <div className="us-main">
      <SubHeader title="Préférences" />
      <div className="px-4 pt-5 space-y-4">
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>Langue</label>
          <select className="us-input"><option>Français</option><option>English</option></select>
        </div>
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider block mb-1.5" style={{ color: 'var(--us-text3)' }}>Thème</label>
          <p className="text-[12.5px]" style={{ color: 'var(--us-text3)' }}>Mode sombre (par défaut)</p>
        </div>
      </div>
    </div>
  )

  return null
}
