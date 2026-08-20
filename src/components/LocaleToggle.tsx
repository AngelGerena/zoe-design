import { useLocale } from '../i18n/LocaleProvider'
import { LOCALES } from '../i18n/strings'

export default function LocaleToggle() {
  const { locale, setLocale } = useLocale()
  return (
    <div className="locale" role="group" aria-label="Language">
      {LOCALES.map(l => (
        <button
          key={l.code}
          type="button"
          className={'locale__btn' + (locale === l.code ? ' is-active' : '')}
          aria-pressed={locale === l.code}
          onClick={() => setLocale(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
