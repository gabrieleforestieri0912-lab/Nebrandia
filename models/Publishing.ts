import supabase from '@/lib/supabase'

export interface PublishingProfile {
  id: string
  user_id: string
  title: string
  profile_key: string
  created_at: string
}

export interface PublicationTarget {
  profileId: string
  platform: string
}

export interface PublicationResult extends PublicationTarget {
  status: 'success' | 'scheduled' | 'error'
  url?: string
  error?: string
}

export interface Publication {
  id: string
  user_id: string
  text: string
  media_urls: string[]
  targets: PublicationTarget[]
  results: PublicationResult[]
  status: 'published' | 'scheduled' | 'partial' | 'failed'
  scheduled_at: string | null
  created_at: string
}

const Publishing = {
  async profiles(userId: string): Promise<PublishingProfile[]> {
    const { data } = await supabase.from('publishing_profiles').select('*').eq('user_id', userId).order('created_at')
    return data || []
  },

  async profile(userId: string, id: string): Promise<PublishingProfile | null> {
    const { data } = await supabase.from('publishing_profiles').select('*').eq('user_id', userId).eq('id', id).maybeSingle()
    return data
  },

  async addProfile(userId: string, title: string, profileKey: string): Promise<PublishingProfile | null> {
    const { data } = await supabase
      .from('publishing_profiles')
      .insert({ user_id: userId, title, profile_key: profileKey })
      .select()
      .single()
    return data
  },

  async removeProfile(userId: string, id: string) {
    await supabase.from('publishing_profiles').delete().eq('user_id', userId).eq('id', id)
  },

  async publications(userId: string, limit = 30): Promise<Publication[]> {
    const { data } = await supabase
      .from('publications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)
    return data || []
  },

  async addPublication(p: Omit<Publication, 'id' | 'created_at'>): Promise<Publication | null> {
    const { data } = await supabase.from('publications').insert(p).select().single()
    return data
  },
}

export default Publishing
