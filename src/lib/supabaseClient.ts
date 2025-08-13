import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ecugswkwgdpirneqacnt.supabase.co' // Your Supabase project URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVjdWdzd2t3Z2RwaXJuZXFhY250Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4MzQ3MzAsImV4cCI6MjA3MDQxMDczMH0.U1OYuOuLOGvGLR5MFw7gQmwThf_XGWaIrsvfN_aAj7M'  // Your anon key

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
  