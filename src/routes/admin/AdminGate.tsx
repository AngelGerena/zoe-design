import { useEffect, useState, type ReactNode } from 'react'
import { supabase } from '../../lib/supabase'

/**
 * Client-side gate. This is a CONVENIENCE, not security.
 * Every table is protected by RLS + is_admin(); a hostile user bypassing this
 * component still gets nothing back from the database.
 */
export default function AdminGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<'checking' | 'in' | 'out'>('checking')
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    supabase.auth.getSession().then(({ data }) => {
      if (alive) setState(data.session ? 'in' : 'out')
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) =>
      setState(s ? 'in' : 'out'))
    return () => { alive = false; sub.subscription.unsubscribe() }
  }, [])

  async function signIn() {
    setErr(null)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    })
    if (error) setErr(error.message)
    else setSent(true)
  }

  if (state === 'checking') return <p className="state">Checking…</p>
  if (state === 'in') return <>{children}</>

  return (
    <div className="container container--narrow section" data-surface="light">
      <h1 className="page-title">Admin</h1>
      {sent ? (
        <p className="notice">Check your email for the sign-in link.</p>
      ) : (
        <>
          <label htmlFor="adm-email">Email</label>
          <input id="adm-email" type="email" value={email}
                 onChange={e => setEmail(e.target.value)}
                 autoComplete="email" />
          <p />
          <button className="btn" onClick={signIn} disabled={!email}>
            Send sign-in link
          </button>
          {err && <p className="error">{err}</p>}
        </>
      )}
    </div>
  )
}
