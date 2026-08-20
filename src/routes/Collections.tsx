import { useLocale } from '../i18n/LocaleProvider'

export default function Collections() {
  const { t } = useLocale()
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">{t('nav.collections')}</h1>
        <p className="muted">Scaffold route. Content module lands here.</p>
      </div>
    </section>
  )
}
