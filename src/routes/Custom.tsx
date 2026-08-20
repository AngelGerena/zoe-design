import { useLocale } from '../i18n/LocaleProvider'

export default function Custom() {
  const { t } = useLocale()
  return (
    <section className="section">
      <div className="container container--narrow">
        <h1 className="page-title">{t('commission.title')}</h1>
        <p className="muted">
          Commission request form scaffold. Writes to commission_requests
          (anon insert allowed, no anon select) with a honeypot field.
        </p>
      </div>
    </section>
  )
}
