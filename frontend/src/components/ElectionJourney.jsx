import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, ChevronRight, ChevronLeft, Award } from 'lucide-react';
import './ElectionJourney.css';

const STEP_ICONS = ['📝', '🔍', '🧑‍💼', '🗳️', '📊'];
const STEP_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#22c55e', '#f59e0b'];

export default function ElectionJourney() {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const steps = Array.from({ length: 5 }, (_, i) => ({
    icon: STEP_ICONS[i],
    color: STEP_COLORS[i],
    title: t(`journey.step${i + 1}_title`),
    desc: t(`journey.step${i + 1}_desc`),
  }));

  const isLastStep = currentStep === steps.length - 1;
  const isComplete = completedSteps.size === steps.length;

  const goNext = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (!isLastStep) setCurrentStep(s => s + 1);
    else setCompletedSteps(new Set(steps.map((_, i) => i)));
  };

  const goPrev = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  };

  const goToStep = (idx) => {
    setCurrentStep(idx);
  };

  const reset = () => {
    setCurrentStep(0);
    setCompletedSteps(new Set());
  };

  return (
    <section id="journey" className="journey section-padding" aria-labelledby="journey-title">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="badge badge-primary">🗺️ Interactive</div>
          <h2 id="journey-title" className="section-title">{t('journey.title')}</h2>
          <p className="section-subtitle">{t('journey.subtitle')}</p>
        </div>

        {/* Stepper Track */}
        <div className="journey__stepper" role="list" aria-label="Election journey steps">
          {steps.map((step, idx) => {
            const isDone = completedSteps.has(idx);
            const isActive = currentStep === idx;
            return (
              <div key={idx} className="journey__step-wrap" role="listitem">
                {/* Connector line */}
                {idx > 0 && (
                  <div
                    className={`journey__connector ${completedSteps.has(idx - 1) ? 'journey__connector--done' : ''}`}
                    aria-hidden="true"
                  />
                )}
                <button
                  className={`journey__step-btn ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => goToStep(idx)}
                  aria-label={`Step ${idx + 1}: ${step.title}${isDone ? ' (completed)' : isActive ? ' (current)' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  style={{ '--step-color': step.color }}
                >
                  {isDone ? <CheckCircle size={20} aria-hidden="true" /> : (
                    <span className="journey__step-number" aria-hidden="true">{idx + 1}</span>
                  )}
                </button>
                <div className="journey__step-label" aria-hidden="true">{step.title}</div>
              </div>
            );
          })}
        </div>

        {/* Content Card */}
        {!isComplete ? (
          <div className="journey__content card card-gradient" role="region" aria-live="polite" aria-label="Step details">
            <div className="journey__content-header">
              <div
                className="journey__step-icon"
                style={{ background: `${STEP_COLORS[currentStep]}20`, color: STEP_COLORS[currentStep] }}
                aria-hidden="true"
              >
                {steps[currentStep].icon}
              </div>
              <div>
                <div className="journey__step-tag" aria-label={`${t('journey.step')} ${currentStep + 1} ${t('journey.of')} ${steps.length}`}>
                  {t('journey.step')} {currentStep + 1} {t('journey.of')} {steps.length}
                </div>
                <h3 className="journey__content-title">{steps[currentStep].title}</h3>
              </div>
            </div>
            <p className="journey__content-desc">{steps[currentStep].desc}</p>

            {/* Action buttons */}
            <div className="journey__actions">
              <button
                className="btn btn-ghost"
                onClick={goPrev}
                disabled={currentStep === 0}
                aria-label={t('journey.prev')}
              >
                <ChevronLeft size={18} aria-hidden="true" />
                {t('journey.prev')}
              </button>
              <button
                className="btn btn-primary"
                onClick={goNext}
                aria-label={isLastStep ? t('journey.complete') : t('journey.next')}
              >
                {isLastStep ? t('journey.complete') : t('journey.next')}
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          /* Completion state */
          <div className="journey__complete card" role="region" aria-live="polite" aria-label="Journey complete">
            <div className="journey__complete-icon animate-bounce" aria-hidden="true">
              <Award size={48} />
            </div>
            <h3 className="journey__complete-title">{t('journey.complete')}</h3>
            <p className="journey__complete-desc">{t('journey.complete_desc')}</p>
            <div className="journey__complete-actions">
              <button className="btn btn-secondary" onClick={reset}>
                Restart Journey
              </button>
              <a
                href="https://voters.eci.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Register to Vote 🗳️
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
