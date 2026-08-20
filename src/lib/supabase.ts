import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) {
  // Fail loud in dev, and make the Netlify cause obvious.
  console.error(
    '[Zoe] Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.\n' +
    'Local: copy .env.example to .env.\n' +
    'Netlify: set them in Site settings > Environment variables, then REDEPLOY. ' +
    'Vite inlines env vars at build time, so a variable added after a build has no effect.'
  )
}

export const supabase = createClient(url ?? '', key ?? '', {
  auth: { persistSession: true, autoRefreshToken: true },
})

export const hasSupabase = Boolean(url && key)
