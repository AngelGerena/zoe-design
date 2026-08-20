export type ProductKind = 'one_of_one' | 'made_to_order' | 'blank'

export interface Product {
  id: string
  slug: string
  category_id: string | null
  product_kind: ProductKind
  size_system: 'us_sneaker' | 'us_boot' | 'apparel' | 'one_size'
  name_en: string
  name_ht: string | null
  description_en: string | null
  description_ht: string | null
  base_price_cents: number
  compare_at_cents: number | null
  lead_time_days: number | null
  hero_media_id: string | null
  published: boolean
  sort_order: number
}

export interface ProductVariant {
  id: string
  product_id: string
  size_label: string
  price_delta_cents: number
  stock_qty: number | null
  active: boolean
}

export interface Category {
  id: string
  slug: string
  name_en: string
  name_ht: string | null
  blurb_en: string | null
  blurb_ht: string | null
  sort_order: number
  published: boolean
}

export interface ShippingRate {
  code: string
  label_en: string
  label_ht: string | null
  amount_cents: number
  states: string[] | null
  active: boolean
}
