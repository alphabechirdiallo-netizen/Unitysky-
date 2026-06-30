'use client'
import { Settings, Star, Shield, Globe, Moon } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useSubscription } from '@/hooks/useParticipants'
import { StarField } from '@/components/ui/StarField'

export default function ParametresPage() {
  const { profile } = useAuth()
  const { subscription } = useSubscription(profile?.id as any)

  return (
    <div className="us-main">
      <div className="relative" style={{ minHeight: 110, background: 'linear-gradient(135deg,#3D2000,#1A0A00)' }}>
        <StarField count={15} />
        <div className="relative z-10 px-5 pt-6 pb-4">
          <h1 className="text-[24px] font-black flex items-center gap-2" style={{ color: 'var(--us-text)' }}>
            <Settings size={22} style={{ color: 'var(--us-orange)' }} /> Paramètres
          </h1>
        </div>
      </div>

      <div className="px-4 pt-2 space-y-4 pb-6">
        {/* Abonnement */}
        <div className="us-card-warm p-4">
          <p className="text-[12px] font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: 'var(--us-text3)' }}>
            <Star size={13} style={{ color: 'var(--us-gold)' }} /> Abonnement
          </p>
          {subscription ? (
            <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.25)' }}>
              <div>
                <p className="font-bold text-[14px]" style={{ color: 'var(--us-text)' }}>Plan {subscription.plan}</p>
                <p className="text-[11.5px]" style={{ color: 'var(--us-text3)' }}>Actif jusqu'au {subscription.expires_at ? new Date(subscription.expires_at).toLocaleDateString('fr-FR') : '—'}</p>
              </div>
              <span className="us-badge us-badge-green">Actif</span>
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-[13px] mb-3" style={{ color: 'var(--us-text2)' }}>Active ton abonnement pour débloquer tous les Skies</p>
              <button className="btn-us w-full">Activer maintenant</button>
            </div>
          )}
        </div>

        {/* Général */}
        <div className="us-card-warm p-4">
          <p className="text-[12px] font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: 'var(--us-text3)' }}>
            <Globe size={13} /> Général
          </p>
          <div className="us-menu-item">
            <span className="text-[14px]" style={{ color: 'var(--us-text)' }}>Langue</span>
            <span className="text-[12.5px]" style={{ color: 'var(--us-text3)' }}>Français</span>
          </div>
          <div className="us-menu-item">
            <span className="text-[14px] flex items-center gap-2" style={{ color: 'var(--us-text)' }}><Moon size={14} /> Apparence</span>
            <span className="text-[12.5px]" style={{ color: 'var(--us-text3)' }}>Sombre</span>
          </div>
          <div className="us-menu-item">
            <span className="text-[14px]" style={{ color: 'var(--us-text)' }}>Profil public</span>
            <label className="us-toggle"><input type="checkbox" defaultChecked /><span className="us-toggle-slider" /></label>
          </div>
        </div>

        {/* Danger zone */}
        <div className="us-card-warm p-4" style={{ borderColor: 'rgba(232,70,70,0.25)' }}>
          <p className="text-[12px] font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: '#FF6B6B' }}>
            <Shield size={13} /> Zone sensible
          </p>
          <button className="text-[13px] font-semibold" style={{ color: '#FF6B6B' }}>Supprimer mon compte</button>
        </div>
      </div>
    </div>
  )
}
