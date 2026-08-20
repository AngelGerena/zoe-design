import { useCallback, useEffect, useState } from 'react'
import { supabase, hasSupabase } from './supabase'
import type { Product } from '../types'

export function useProducts(limit?: number) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!hasSupabase) { setLoading(false); setProducts([]); return }
    setLoading(true); setError(null)
    let q = supabase.from('products').select('*')
      .eq('published', true).is('deleted_at', null)
      .order('sort_order', { ascending: true })
    if (limit) q = q.limit(limit)
    const { data, error } = await q
    if (error) setError(error.message)
    else setProducts((data ?? []) as Product[])
    setLoading(false)
  }, [limit])

  useEffect(() => { void load() }, [load])
  return { products, loading, error, reload: load }
}
