import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle, Shield, Globe } from 'lucide-react';
import './HeroSection.css';

const STATS = [
  { icon: '🗺️', key: 'stat1', value: '5' },
  { icon: '🌐', key: 'stat2', value: '2' },
  { icon: '📄', key: 'stat3', value: '12+' },
];

export default function HeroSection() {
  const { t } = useTranslation();

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Animated background blobs */}
      <div className="hero__blobs" aria-hidden="true">
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__blob hero__blob--3" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          {/* Badge */}
          <div className="hero__badge animate-fade-in">
            <span className="hero__badge-dot" aria-hidden="true" />
            {t('hero.badge')}
          </div>

          {/* Title */}
          <h1 id="hero-title" className="hero__title">
            {t('hero.title')}{' '}
            <span className="text-gradient">{t('hero.title_highlight')}</span>{' '}
            {t('hero.title_end')}
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle">{t('hero.subtitle')}</p>

          {/* Trust badges */}
          <div className="hero__trust" aria-label="Platform features">
            <span className="hero__trust-item">
              <CheckCircle size={14} aria-hidden="true" /> Free &amp; Open
            </span>
            <span className="hero__trust-item">
              <Shield size={14} aria-hidden="true" /> Secure
            </span>
            <span className="hero__trust-item">
              <Globe size={14} aria-hidden="true" /> Multilingual
            </span>
          </div>

          {/* CTAs */}
          <div className="hero__ctas">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => scrollTo('#journey')}
              aria-label={t('hero.cta_primary')}
            >
              {t('hero.cta_primary')}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => scrollTo('#eligibility')}
              aria-label={t('hero.cta_secondary')}
            >
              {t('hero.cta_secondary')}
            </button>
          </div>

          {/* Stats */}
          <div className="hero__stats" aria-label="Quick stats">
            {STATS.map(stat => (
              <div key={stat.key} className="hero__stat">
                <div className="hero__stat-value">
                  <span aria-hidden="true">{stat.icon}</span> {stat.value}
                </div>
                <div className="hero__stat-label">{t(`hero.${stat.key}`)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card-stack">
            <div className="hero__card hero__card--back" />
            <div className="hero__card hero__card--mid" />
            <div className="hero__card hero__card--front">
              <div className="hero__vote-icon animate-float">🗳️</div>
              <div className="hero__card-label">Your Vote Matters</div>
              <div className="hero__card-sub">Every vote shapes the future</div>
              <div className="hero__progress-track">
                <div className="hero__step-dot hero__step-dot--done">✓</div>
                <div className="hero__step-line hero__step-line--done" />
                <div className="hero__step-dot hero__step-dot--done">✓</div>
                <div className="hero__step-line" />
                <div className="hero__step-dot hero__step-dot--active">3</div>
                <div className="hero__step-line" />
                <div className="hero__step-dot">4</div>
                <div className="hero__step-line" />
                <div className="hero__step-dot">5</div>
              </div>
            </div>
          </div>
          {/* Floating chips */}
          <div className="hero__chip hero__chip--1">📋 Register Now</div>
          <div className="hero__chip hero__chip--2">🏆 Your Rights</div>
          <div className="hero__chip hero__chip--3">📍 Find Booth</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}
