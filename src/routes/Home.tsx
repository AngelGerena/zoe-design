import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleProvider'
import { useProducts } from '../lib/useProducts'
import ProductCard from '../components/ProductCard'
import { Loading, ErrorState, Empty } from '../components/States'

export default function Home() {
  const { t } = useLocale()
  const { products, loading, error, reload } = useProducts(6)

  return (
    <>
      <section className="hero">
        <div className="container container--wide hero__grid">
          <div className="hero__copy">
            <p className="label label--accent">Zoe Design</p>
            <h1>Built<br />By Hand</h1>
            <p className="hero__sub">
              Placeholder positioning line — replace with the studio's own words once confirmed.
            </p>
            <div className="hero__cta">
              <Link className="btn" to="/shop">{t('hero.cta')}</Link>
              <Link className="btn btn--ghost" to="/studio">{t('hero.secondary')}</Link>
            </div>
          </div>
          <div className="hero__art">
            <img
              className="hero__logo"
              src="/images/zoe-scene@800.png"
              alt="Zoe Design"
              width={800} height={991}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section" id="grid">
        <div className="container container--wide">
          <div className="grid-head">
            <h2>{t('shop.title')}</h2>
            <Link className="btn btn--ghost btn--sm" to="/shop">{t('shop.viewAll')}</Link>
          </div>
          {loading ? <Loading />
            : error ? <ErrorState onRetry={reload} />
            : products.length === 0 ? <Empty />
            : <div className="products">
                {products.map(p => <ProductCard key={p.id} p={p} />)}
              </div>}
        </div>
      </section>

      <section className="ship" aria-label="Shipping">
        <div><strong>$12</strong><span>{t('ship.fl')}</span></div>
        <div><strong>$25</strong><span>{t('ship.us')}</span></div>
        <div><strong>$0</strong><span>{t('ship.pickup')}</span></div>
      </section>
    </>
  )
}
