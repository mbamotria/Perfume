import { createClient } from '@supabase/supabase-js'

// Create a single supabase client exposed to the browser
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)