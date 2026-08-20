import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleProvider'

export default function NotFound() {
  const { t } = useLocale()
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">404</h1>
        <Link className="btn" to="/">{t('common.back')}</Link>
      </div>
    </section>
  )
}
