'use client'
import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useSkies(status?: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [skies, setSkies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchSkies = useCallback(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    let query = sb.from('v_skies_public').select('*')
      .order('is_featured', { ascending: false })
      .order('starts_at', { ascending: false })
    if (status) query = query.eq('status', status)
    const { data } = await query
    if (data) setSkies(data)
    setLoading(false)
  }, [supabase, status])

  useEffect(() => {
    fetchSkies()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    // Realtime sur realtime_counters ET skies
    const channel = sb
      .channel('realtime_skies_watch')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'realtime_counters' }, () => fetchSkies())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'skies' }, () => fetchSkies())
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'winner_videos' }, () => fetchSkies())
      .subscribe()

    // Countdown live — décrémente chaque seconde
    const interval = setInterval(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setSkies(prev => prev.map((sky: any) => ({
        ...sky,
        seconds_remaining: sky.seconds_remaining != null && sky.seconds_remaining > 0
          ? sky.seconds_remaining - 1 : sky.seconds_remaining
      })))
    }, 1000)

    return () => {
      sb.removeChannel(channel)
      clearInterval(interval)
    }
  }, [supabase, fetchSkies])

  return { skies, loading, refetch: fetchSkies }
}

// Realtime compteur participants pour une sky individuelle
export function useSkyRealtime(skyId: string) {
  const [participantCount, setParticipantCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    sb.from('realtime_counters').select('participant_count').eq('sky_id', skyId).single()
      .then(({ data }: { data: { participant_count: number } | null }) => {
        if (data) setParticipantCount(data.participant_count)
      })

    const channel = sb
      .channel(`sky_counter_${skyId}`)
      .on('postgres_changes', {
        event: 'UPDATE', schema: 'public', table: 'realtime_counters',
        filter: `sky_id=eq.${skyId}`
      }, (payload: { new: { participant_count: number } }) => {
        setParticipantCount(payload.new.participant_count)
      })
      .subscribe()

    return () => { sb.removeChannel(channel) }
  }, [skyId, supabase])

  return participantCount
}

// Hook pour rejoindre un sky via join_sky()
export function useJoinSky() {
  const [joining, setJoining] = useState(false)
  const supabase = createClient()

  const joinSky = async (skyId: string): Promise<{ success: boolean; error?: string; participation_id?: string; already_joined?: boolean }> => {
    setJoining(true)
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sb = supabase as any
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return { success: false, error: 'not_authenticated' }

      const { data, error } = await sb.rpc('join_sky', {
        p_sky_id: skyId,
        p_user_id: user.id
      })
      if (error) return { success: false, error: error.message }
      return data
    } finally {
      setJoining(false)
    }
  }

  return { joinSky, joining }
}

// Hook pour lire les défis d'un sky
export function useSkyDetails(skyId: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [sky, setSky] = useState<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [challenges, setChallenges] = useState<any[]>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [algoConfig, setAlgoConfig] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!skyId) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any
    Promise.all([
      sb.from('v_skies_public').select('*').eq('id', skyId).single(),
      sb.from('sky_challenges').select('*').eq('sky_id', skyId).order('display_order'),
      sb.from('algorithm_configs').select('*').eq('sky_id', skyId).single(),
    ]).then(([skyRes, challengesRes, algoRes]: [
      { data: any }, { data: any[] }, { data: any }
    ]) => {
      if (skyRes.data) setSky(skyRes.data)
      if (challengesRes.data) setChallenges(challengesRes.data)
      if (algoRes.data) setAlgoConfig(algoRes.data)
      setLoading(false)
    })
  }, [skyId, supabase])

  return { sky, challenges, algoConfig, loading }
}
