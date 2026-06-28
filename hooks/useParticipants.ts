'use client'
import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'

// Classement global participants via v_participants_leaderboard
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useParticipants(search?: string, minLevel?: number) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [participants, setParticipants] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchParticipants = useCallback(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    let query = sb.from('v_participants_leaderboard').select('*')
      .order('global_rank', { ascending: true })
      .limit(50)
    if (search) query = query.ilike('username', `%${search}%`)
    if (minLevel) query = query.gte('level', minLevel)
    const { data } = await query
    if (data) setParticipants(data)
    setLoading(false)
  }, [supabase, search, minLevel])

  useEffect(() => { fetchParticipants() }, [fetchParticipants])
  return { participants, loading, refetch: fetchParticipants }
}

// Profil public d'un utilisateur via v_profile_public
export function usePublicProfile(userId: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!userId) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('v_profile_public').select('*').eq('id', userId).single()
      .then(({ data }: { data: any }) => {
        if (data) setProfile(data)
        setLoading(false)
      })
  }, [userId, supabase])

  return { profile, loading }
}

// Mes participations enrichies via v_my_participations
export function useMyParticipations(userId?: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [participations, setParticipations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!userId) { setLoading(false); return }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('v_my_participations').select('*')
      .eq('user_id', userId)
      .order('joined_at', { ascending: false })
      .then(({ data }: { data: any[] | null }) => {
        if (data) setParticipations(data)
        setLoading(false)
      })
  }, [userId, supabase])

  return { participations, loading }
}

// Classement par sky via v_sky_leaderboard
export function useSkyLeaderboard(skyId: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [leaderboard, setLeaderboard] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!skyId) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('v_sky_leaderboard').select('*')
      .eq('sky_id', skyId)
      .order('rank', { ascending: true })
      .limit(20)
      .then(({ data }: { data: any[] | null }) => {
        if (data) setLeaderboard(data)
        setLoading(false)
      })

    // Realtime: mise à jour du classement quand les scores changent
    const channel = sb
      .channel(`sky_leaderboard_${skyId}`)
      .on('postgres_changes', {
        event: 'UPDATE', schema: 'public', table: 'participations',
        filter: `sky_id=eq.${skyId}`
      }, () => {
        sb.from('v_sky_leaderboard').select('*')
          .eq('sky_id', skyId).order('rank', { ascending: true }).limit(20)
          .then(({ data }: { data: any[] | null }) => { if (data) setLeaderboard(data) })
      })
      .subscribe()

    return () => { sb.removeChannel(channel) }
  }, [skyId, supabase])

  return { leaderboard, loading }
}

// Hook pour soumettre une réponse à un défi
export function useSubmitChallenge() {
  const [submitting, setSubmitting] = useState(false)
  const supabase = createClient()

  const submitResponse = async (params: {
    participation_id: string
    challenge_id: string
    response: Record<string, unknown>
    time_taken_ms?: number
  }) => {
    setSubmitting(true)
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sb = supabase as any
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return { success: false, error: 'not_authenticated' }

      const { data, error } = await sb.rpc('submit_challenge_response', {
        p_participation_id: params.participation_id,
        p_challenge_id: params.challenge_id,
        p_user_id: user.id,
        p_response: params.response,
        p_time_taken_ms: params.time_taken_ms ?? null,
      })
      if (error) return { success: false, error: error.message }
      return data
    } finally {
      setSubmitting(false)
    }
  }

  return { submitResponse, submitting }
}

// Hook XP transactions d'un user
export function useXpHistory(userId?: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!userId) { setLoading(false); return }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('xp_transactions').select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(30)
      .then(({ data }: { data: any[] | null }) => {
        if (data) setTransactions(data)
        setLoading(false)
      })
  }, [userId, supabase])

  return { transactions, loading }
}

// Hook pour les gagnants + vidéos champagne
export function useWinners(skyId?: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [winners, setWinners] = useState<any[]>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [videos, setVideos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    const promises = []

    let wQuery = sb.from('winners').select(`
      *,
      profiles:user_id (username, full_name, avatar_url, level),
      skies:sky_id (title, reward_description, cover_image_url)
    `).order('selected_at', { ascending: false }).limit(20)
    if (skyId) wQuery = wQuery.eq('sky_id', skyId)
    promises.push(wQuery)

    let vQuery = sb.from('winner_videos').select('*').eq('is_published', true)
      .order('published_at', { ascending: false })
    if (skyId) vQuery = vQuery.eq('sky_id', skyId)
    promises.push(vQuery)

    Promise.all(promises).then(([wRes, vRes]: [{ data: any[] }, { data: any[] }]) => {
      if (wRes.data) setWinners(wRes.data)
      if (vRes.data) setVideos(vRes.data)
      setLoading(false)
    })

    // Realtime : nouveau gagnant sélectionné
    const channel = sb
      .channel('winners_realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'winners' }, () => {
        let q = sb.from('winners').select(`*, profiles:user_id (username, full_name, avatar_url, level), skies:sky_id (title, reward_description, cover_image_url)`).order('selected_at', { ascending: false }).limit(20)
        if (skyId) q = q.eq('sky_id', skyId)
        q.then(({ data }: { data: any[] | null }) => { if (data) setWinners(data) })
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'winner_videos' }, () => {
        let q = sb.from('winner_videos').select('*').eq('is_published', true).order('published_at', { ascending: false })
        if (skyId) q = q.eq('sky_id', skyId)
        q.then(({ data }: { data: any[] | null }) => { if (data) setVideos(data) })
      })
      .subscribe()

    return () => { sb.removeChannel(channel) }
  }, [skyId, supabase])

  return { winners, videos, loading }
}

// Hook abonnements utilisateur
export function useSubscription(userId?: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [subscription, setSubscription] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!userId) { setLoading(false); return }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('subscriptions').select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
      .then(({ data }: { data: any }) => {
        setSubscription(data)
        setLoading(false)
      })
  }, [userId, supabase])

  return { subscription, loading }
}

// Hook configurations de niveaux (pour affichage gamification)
export function useLevelConfigs() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [levels, setLevels] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('level_configs').select('*').order('level', { ascending: true })
      .then(({ data }: { data: any[] | null }) => { if (data) setLevels(data) })
  }, [supabase])

  return levels
}
