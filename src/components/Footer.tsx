import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleProvider'

export default function Footer() {
  const { t } = useLocale()
  return (
    <footer className="footer">
      <div className="container container--wide">
        <div className="footer__grid">
          <div>
            <h3>{t('footer.shop')}</h3>
            <ul>
              <li><Link to="/shop">{t('nav.new')}</Link></li>
              <li><Link to="/collections">{t('nav.collections')}</Link></li>
              <li><Link to="/custom">{t('nav.custom')}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{t('footer.help')}</h3>
            <ul>
              <li><Link to="/order">{t('order.title')}</Link></li>
              <li><Link to="/shipping">{t('ship.fl')}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{t('footer.studio')}</h3>
            <ul><li><Link to="/studio">{t('nav.studio')}</Link></li></ul>
          </div>
          <div>
            <h3>{t('footer.follow')}</h3>
            <ul>
              <li><a href="#" rel="noopener">Instagram</a></li>
              <li><a href="#" rel="noopener">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Zoe Design. {t('footer.rights')}</span>
          <span>Built by Finesse Media</span>
        </div>
      </div>
    </footer>
  )
}
