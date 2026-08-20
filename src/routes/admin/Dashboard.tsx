import { supabase } from '../../lib/supabase'

const MODULES = [
  { name: 'Products',    note: 'Catalog, variants, sizes, pricing' },
  { name: 'Media',       note: 'Upload — auto cutout, square crop, WebP' },
  { name: 'Commissions', note: 'Requests, quotes, deposits' },
  { name: 'Orders',      note: 'Job board, queue, progress photos' },
  { name: 'Shipping',    note: 'FL / nationwide / pickup rates' },
  { name: 'Settings',    note: 'Lead time, capacity, deposit %, content' },
]

export default function Dashboard() {
  return (
    <div className="admin" data-surface="light">
      <div className="container section">
        <div className="grid-head">
          <h1 className="page-title">Zoe Design — Admin</h1>
          <button className="btn btn--ghost btn--sm"
                  onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
        <div className="admin__grid">
          {MODULES.map(m => (
            <div className="admin__card" key={m.name}>
              <h2>{m.name}</h2>
              <p className="muted">{m.note}</p>
              <span className="tag">Scaffold</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
