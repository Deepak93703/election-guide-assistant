import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Globe, Menu, X, Vote } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const NAV_ITEMS = [
  { key: 'journey', href: '#journey' },
  { key: 'timeline', href: '#timeline' },
  { key: 'documents', href: '#documents' },
  { key: 'checker', href: '#eligibility' },
  { key: 'assistant', href: '#assistant' },
  { key: 'location', href: '#location' },
  { key: 'quiz', href: '#quiz' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en');
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="#" className="navbar__logo" aria-label="Election Guide Assistant Home">
          <div className="navbar__logo-icon" aria-hidden="true">
            <Vote size={20} />
          </div>
          <span className="navbar__logo-text">ElectionGuide</span>
        </a>

        {/* Desktop Nav */}
        <nav className="navbar__links" role="navigation" aria-label="Main navigation">
          {NAV_ITEMS.map(item => (
            <a
              key={item.key}
              href={item.href}
              className="navbar__link"
              onClick={e => handleNavClick(e, item.href)}
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <button
            onClick={toggleLanguage}
            className="navbar__icon-btn"
            aria-label={`Switch to ${i18n.language === 'en' ? 'Hindi' : 'English'}`}
            title={t('common.language')}
          >
            <Globe size={18} />
            <span className="navbar__lang-label">
              {i18n.language === 'en' ? 'हिं' : 'EN'}
            </span>
          </button>

          <button
            onClick={toggleTheme}
            className="navbar__icon-btn"
            aria-label={theme === 'dark' ? t('common.light_mode') : t('common.dark_mode')}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen(v => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav className="navbar__mobile-menu" role="navigation" aria-label="Mobile navigation">
          {NAV_ITEMS.map(item => (
            <a
              key={item.key}
              href={item.href}
              className="navbar__mobile-link"
              onClick={e => handleNavClick(e, item.href)}
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
