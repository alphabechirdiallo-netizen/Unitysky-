export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string | null
          full_name: string | null
          email: string
          phone: string | null
          whatsapp_number: string | null
          country: string | null
          avatar_url: string | null
          subscription_status: 'active' | 'inactive' | 'trial' | 'cancelled' | 'expired'
          subscription_end_date: string | null
          is_active: boolean
          xp_points: number
          level: number
          last_seen_at: string | null
          last_password_changed_at: string | null
          total_participations: number
          total_wins: number
          total_xp_earned: number
          preferences: Json
          notification_preferences: Json
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: {
          username?: string | null; full_name?: string | null; email?: string;
          phone?: string | null; whatsapp_number?: string | null; country?: string | null;
          avatar_url?: string | null; subscription_status?: string; subscription_end_date?: string | null;
          is_active?: boolean; xp_points?: number; level?: number; last_seen_at?: string | null;
          last_password_changed_at?: string | null; preferences?: unknown; notification_preferences?: unknown;
        }
      }
      skies: {
        Row: {
          id: string
          title: string
          slug: string
          description: string | null
          short_description: string | null
          cover_image_url: string | null
          reward_value: number | null
          reward_description: string
          reward_type: 'cash' | 'subscription' | 'product' | 'voucher' | 'experience' | 'other'
          reward_partner_name: string | null
          reward_partner_logo: string | null
          reward_partner_email: string | null
          max_participants: number | null
          current_participants: number
          status: 'draft' | 'scheduled' | 'active' | 'ended' | 'cancelled'
          is_featured: boolean
          starts_at: string | null
          ends_at: string | null
          winner_id: string | null
          winner_selected_at: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['skies']['Row'], 'created_at' | 'updated_at' | 'current_participants'>
        Update: Partial<Database['public']['Tables']['skies']['Insert']>
      }
      participations: {
        Row: {
          id: string
          sky_id: string
          user_id: string
          status: 'active' | 'completed' | 'disqualified' | 'winner'
          score: number
          speed_bonus: number
          rank: number | null
          metadata: Json
          joined_at: string
          completed_at: string | null
        }
      }
      winners: {
        Row: {
          id: string
          sky_id: string
          user_id: string
          participation_id: string
          final_score: number | null
          selection_method: string | null
          selected_at: string
          notified_at: string | null
          notification_status: string
          reward_status: string
          reward_tracking_ref: string | null
          admin_notes: string | null
          partner_notified_at: string | null
        }
      }
      winner_videos: {
        Row: {
          id: string
          sky_id: string
          winner_id: string
          title: string | null
          description: string | null
          video_url: string | null
          thumbnail_url: string | null
          duration_seconds: number | null
          is_published: boolean
          published_at: string | null
          view_count: number
          status: 'processing' | 'ready' | 'published' | 'archived'
          created_at: string
        }
      }
      level_configs: {
        Row: {
          level: number
          label: string
          xp_required: number
          badge_icon: string | null
          badge_color: string | null
          perks: Json
          created_at: string
        }
      }
      xp_transactions: {
        Row: {
          id: string
          user_id: string
          amount: number
          reason: string
          reference_id: string | null
          old_xp: number
          new_xp: number
          old_level: number
          new_level: number
          created_at: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          channel: string
          subject: string | null
          payload: Json
          status: string
          retry_count: number
          created_at: string
        }
      }
      realtime_counters: {
        Row: {
          sky_id: string
          participant_count: number
          active_count: number
          completed_count: number
          updated_at: string
        }
      }
    }
    Views: {
      v_skies_public: {
        Row: {
          id: string
          title: string
          slug: string
          description: string | null
          short_description: string | null
          cover_image_url: string | null
          reward_value: number | null
          reward_description: string
          reward_type: string
          reward_partner_name: string | null
          reward_partner_logo: string | null
          max_participants: number | null
          current_participants: number
          status: string
          is_featured: boolean
          starts_at: string | null
          ends_at: string | null
          seconds_remaining: number | null
          participant_count: number | null
          active_count: number | null
          completed_count: number | null
          winner_id: string | null
          winner_selected_at: string | null
          winner_username: string | null
          winner_full_name: string | null
          winner_avatar_url: string | null
          winner_level: number | null
          winner_level_label: string | null
          winner_badge_icon: string | null
          winner_video_id: string | null
          winner_video_url: string | null
          winner_video_thumbnail: string | null
          winner_video_title: string | null
          winner_video_duration: number | null
          challenge_count: number | null
        }
      }
      v_participants_leaderboard: {
        Row: {
          id: string
          username: string | null
          full_name: string | null
          avatar_url: string | null
          level: number
          xp_points: number
          total_participations: number
          total_wins: number
          country: string | null
          level_label: string
          level_badge: string | null
          level_color: string | null
          next_level_xp: number | null
          level_progress_pct: number | null
          presence_status: string
          last_seen_at: string | null
          global_rank: number | null
          member_since: string
        }
      }
      v_my_participations: {
        Row: {
          participation_id: string
          user_id: string
          participation_status: string
          score: number
          rank: number | null
          joined_at: string
          completed_at: string | null
          sky_id: string
          sky_title: string
          sky_slug: string
          cover_image_url: string | null
          reward_description: string
          reward_type: string
          sky_status: string
          ends_at: string | null
          seconds_remaining: number | null
          total_challenges: number | null
          completed_challenges: number | null
          is_winner: boolean
          winner_video_url: string | null
          winner_video_thumbnail: string | null
        }
      }
      v_rewards_catalog: {
        Row: {
          sky_id: string
          title: string
          slug: string
          short_description: string | null
          cover_image_url: string | null
          reward_value: number | null
          reward_description: string
          reward_type: string
          reward_partner_name: string | null
          sky_status: string
          starts_at: string | null
          ends_at: string | null
          is_featured: boolean
          seconds_remaining: number | null
          current_participants: number
          max_participants: number | null
          winner_id: string | null
          winner_username: string | null
          winner_full_name: string | null
          winner_avatar_url: string | null
          winner_level: number | null
          winner_video_url: string | null
          winner_video_thumbnail: string | null
          winner_video_title: string | null
          winner_selected_at: string | null
        }
      }
    }
    Functions: {
      join_sky: {
        Args: { p_sky_id: string; p_user_id: string }
        Returns: Json
      }
      get_my_account: {
        Args: Record<never, never>
        Returns: Json
      }
      update_user_preferences: {
        Args: { p_preferences?: Json; p_notification_preferences?: Json }
        Returns: Json
      }
      claim_daily_login_xp: {
        Args: { p_user_id: string }
        Returns: Json
      }
      update_last_seen: {
        Args: { p_user_id: string }
        Returns: void
      }
      get_admin_dashboard_stats: {
        Args: Record<never, never>
        Returns: Json
      }
      check_profile_complete_xp: {
        Args: { p_user_id: string }
        Returns: Json
      }
    }
  }
}

// Convenience types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Sky = Database['public']['Tables']['skies']['Row']
export type SkyPublic = Database['public']['Views']['v_skies_public']['Row']
export type Participation = Database['public']['Tables']['participations']['Row']
export type ParticipantLeaderboard = Database['public']['Views']['v_participants_leaderboard']['Row']
export type MyParticipation = Database['public']['Views']['v_my_participations']['Row']
export type RewardsCatalog = Database['public']['Views']['v_rewards_catalog']['Row']
export type LevelConfig = Database['public']['Tables']['level_configs']['Row']
export type WinnerVideo = Database['public']['Tables']['winner_videos']['Row']
