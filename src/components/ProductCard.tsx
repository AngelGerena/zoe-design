import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleProvider'
import { money, pick } from '../lib/format'
import type { Product } from '../types'

export default function ProductCard({ p, image }: { p: Product; image?: string }) {
  const { t, locale } = useLocale()
  const badge =
    p.product_kind === 'one_of_one' ? t('shop.oneOfOne')
    : p.product_kind === 'made_to_order' ? t('shop.madeToOrder')
    : null

  return (
    <Link to={`/product/${p.slug}`} className="card">
      <div className="card__media">
        {image
          ? <img src={image} alt={pick(p, 'name', locale)} loading="lazy" />
          : <div className="card__media-empty" aria-hidden="true" />}
        {badge && <span className="card__pill">{badge}</span>}
      </div>
      <div className="card__body">
        <span className="card__name">{pick(p, 'name', locale)}</span>
        <span className="card__meta">{money(p.base_price_cents, locale)}</span>
      </div>
    </Link>
  )
}
