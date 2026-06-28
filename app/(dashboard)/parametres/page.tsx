'use client'
import { Settings, Star, Shield, Bell } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useSubscription } from '@/hooks/useParticipants'

export default function ParametresPage() {
  const { profile } = useAuth()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { subscription, loading: subLoading } = useSubscription(profile?.id as any)

  return (
    <div className="page-enter p-6">
      <h1 className="text-[22px] font-extrabold text-gray-900 mb-1 flex items-center gap-2">
        <Settings className="w-6 h-6 text-violet-600" /> Paramètres
      </h1>
      <p className="text-[13.5px] text-gray-500 mb-6">
        Configuration générale de ton compte UnitySky.
      </p>

      <div className="max-w-2xl space-y-5">

        {/* Général */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-[14px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Settings className="w-4 h-4 text-gray-400" /> Général
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                Fuseau horaire
              </label>
              <select className="border-[1.5px] border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] text-gray-800 outline-none font-[Inter] focus:border-violet-400 transition-all">
                <option value="Europe/Paris">Europe/Paris</option>
                <option value="Africa/Ouagadougou">Africa/Ouagadougou</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Asia/Tokyo">Asia/Tokyo</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                Langue de l'interface
              </label>
              <select className="border-[1.5px] border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] text-gray-800 outline-none font-[Inter] focus:border-violet-400 transition-all">
                <option>Français</option>
                <option>English</option>
                <option>Español</option>
              </select>
            </div>
          </div>
        </div>

        {/* Abonnement — subscriptions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-[14px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" /> Abonnement
          </h3>
          {subLoading ? (
            <div className="h-16 bg-gray-50 rounded-xl animate-pulse" />
          ) : subscription ? (
            <div className="space-y-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-bold text-emerald-700 text-[14px]">
                      Abonnement {subscription.plan} — Actif
                    </p>
                    <p className="text-[12.5px] text-emerald-600 mt-0.5">
                      {subscription.expires_at
                        ? `Expire le ${new Date(subscription.expires_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`
                        : 'Pas de date d\'expiration'}
                    </p>
                  </div>
                  <span className="text-[11px] bg-emerald-100 text-emerald-700 border border-emerald-300 px-2.5 py-1 rounded-full font-bold">
                    ACTIF
                  </span>
                </div>
                <div className="flex gap-2 mt-3">
                  <span className="text-[12px] text-emerald-600">
                    Fournisseur : {subscription.payment_provider || 'Non renseigné'}
                  </span>
                  {subscription.auto_renew && (
                    <span className="text-[12px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                      Renouvellement auto
                    </span>
                  )}
                </div>
              </div>
              <button className="w-full border border-red-200 text-red-600 py-2.5 rounded-xl text-[13px] font-semibold hover:bg-red-50 transition-all">
                Annuler l'abonnement
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-violet-50 to-pink-50 border border-violet-100 rounded-xl p-5">
              <p className="text-[14px] font-bold text-gray-900 mb-1">
                Statut : <span className="text-gray-500">Inactif</span>
              </p>
              <p className="text-[13px] text-gray-500 mb-4">
                Active ton abonnement pour accéder à tous les Skies et multiplier tes chances de gagner.
              </p>
              <div className="flex gap-3 flex-wrap">
                <button className="btn-grad flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-bold">
                  <Star className="w-4 h-4" /> Mensuel
                </button>
                <button className="border-2 border-violet-300 text-violet-700 flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-bold hover:bg-violet-50 transition-all">
                  <Star className="w-4 h-4" /> Annuel (–30%)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notifications globales */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-[14px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Bell className="w-4 h-4 text-violet-500" /> Notifications
          </h3>
          <p className="text-[13.5px] text-gray-500">
            Gère tes préférences de notifications dans{' '}
            <a href="/compte" className="text-violet-600 font-semibold hover:underline">
              Mon compte → Notifications
            </a>.
          </p>
        </div>

        {/* Zone dangereuse */}
        <div className="bg-white rounded-2xl border border-red-100 p-6">
          <h3 className="text-[14px] font-bold text-red-600 mb-4 pb-2 border-b border-red-50 flex items-center gap-2">
            <Shield className="w-4 h-4" /> Zone dangereuse
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-semibold text-gray-800">Supprimer le compte</p>
              <p className="text-[12.5px] text-gray-400 mt-0.5">
                Action irréversible. Toutes tes données et participations seront supprimées.
              </p>
            </div>
            <button className="text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded-xl text-[13px] font-semibold hover:bg-red-100 transition-all">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
