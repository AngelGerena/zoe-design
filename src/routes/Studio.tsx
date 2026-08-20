import { useLocale } from '../i18n/LocaleProvider'

export default function Studio() {
  const { t } = useLocale()
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">{t('nav.studio')}</h1>
        <p className="muted">Scaffold route. Content module lands here.</p>
      </div>
    </section>
  )
}
