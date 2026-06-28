'use client'
import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [profile, setProfile] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchProfile = useCallback(async (userId: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    // Utilise get_my_account() pour récupérer le profil complet enrichi (niveau, XP, abonnement, prefs)
    const { data } = await sb.rpc('get_my_account')
    if (data && !data.error) {
      setProfile(data)
    } else {
      // Fallback direct sur profiles
      const { data: p } = await sb.from('profiles').select('*').eq('id', userId).single()
      if (p) setProfile(p)
    }
  }, [supabase])

  const updateLastSeen = useCallback(async (userId: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    await sb.rpc('update_last_seen', { p_user_id: userId })
    await sb.rpc('claim_daily_login_xp', { p_user_id: userId })
  }, [supabase])

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      if (user) {
        fetchProfile(user.id)
        updateLastSeen(user.id)
      }
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id)
        updateLastSeen(session.user.id)
      } else {
        setProfile(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, fetchProfile, updateLastSeen])

  const signOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  const refreshProfile = useCallback(() => {
    if (user) fetchProfile(user.id)
  }, [user, fetchProfile])

  return { user, profile, loading, signOut, refreshProfile }
}
