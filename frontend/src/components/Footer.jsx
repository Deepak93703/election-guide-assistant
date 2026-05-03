import { useTranslation } from 'react-i18next';
import { Vote, ExternalLink, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <Vote size={20} />
          </div>
          <div>
            <div className="footer__brand-name">ElectionGuide Assistant</div>
            <p className="footer__tagline">{t('footer.tagline')}</p>
          </div>
        </div>

        <div className="footer__links">
          <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer" className="footer__link">
            ECI Official <ExternalLink size={12} />
          </a>
          <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="footer__link">
            Voter Registration <ExternalLink size={12} />
          </a>
          <a href="tel:1950" className="footer__link">Helpline: 1950</a>
        </div>

        <div className="footer__bottom">
          <p className="footer__disclaimer">{t('footer.disclaimer')}</p>
          <p className="footer__copy">
            © {year} ElectionGuide. Made with <Heart size={12} className="footer__heart" /> for Indian Democracy. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
