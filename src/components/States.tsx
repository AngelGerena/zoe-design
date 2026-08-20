import { useLocale } from '../i18n/LocaleProvider'

export function Loading() {
  const { t } = useLocale()
  return <p className="state" role="status">{t('common.loading')}…</p>
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  const { t } = useLocale()
  return (
    <div className="state error">
      <p>{t('common.error')}</p>
      {onRetry && <button className="btn btn--ghost btn--sm" onClick={onRetry}>{t('common.retry')}</button>}
    </div>
  )
}

export function Empty({ message }: { message?: string }) {
  const { t } = useLocale()
  return <p className="state">{message ?? t('shop.empty')}</p>
}
