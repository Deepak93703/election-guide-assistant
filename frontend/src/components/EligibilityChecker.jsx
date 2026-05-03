import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { validateAge } from '../utils/sanitize';
import './EligibilityChecker.css';

export default function EligibilityChecker() {
  const { t } = useTranslation();
  const [age, setAge] = useState('');
  const [isCitizen, setIsCitizen] = useState(true);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const checkEligibility = (e) => {
    e.preventDefault();
    setError('');
    
    const ageValidation = validateAge(age);
    if (!ageValidation.valid) {
      setError(ageValidation.error);
      return;
    }

    setLoading(true);
    
    // Simulate API call/processing time
    setTimeout(() => {
      const parsedAge = parseInt(age, 10);
      if (!isCitizen) {
        setResult('ineligible_citizen');
      } else if (parsedAge < 18) {
        setResult('ineligible_age');
      } else {
        setResult('eligible');
      }
      setLoading(false);
    }, 800);
  };

  const reset = () => {
    setAge('');
    setIsCitizen(true);
    setResult(null);
    setError('');
  };

  return (
    <section id="eligibility" className="eligibility-section section-padding-sm">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge badge-secondary">🔍 Tool</div>
          <h2 className="section-title">{t('eligibility.title')}</h2>
          <p className="section-subtitle mx-auto">{t('eligibility.subtitle')}</p>
        </div>

        <div className="eligibility-card card">
          {!result ? (
            <form onSubmit={checkEligibility} className="eligibility-form">
              <div className="form-group">
                <label htmlFor="age" className="form-label">{t('eligibility.age_label')}</label>
                <input
                  type="number"
                  id="age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={t('eligibility.age_placeholder')}
                  className={`form-input ${error ? 'error' : ''}`}
                  min="1"
                  max="120"
                />
                {error && <span className="form-error">{error}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">{t('eligibility.citizen_label')}</label>
                <div className="radio-group">
                  <label className={`radio-label ${isCitizen ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="citizen"
                      checked={isCitizen}
                      onChange={() => setIsCitizen(true)}
                    />
                    {t('eligibility.citizen_yes')}
                  </label>
                  <label className={`radio-label ${!isCitizen ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="citizen"
                      checked={!isCitizen}
                      onChange={() => setIsCitizen(false)}
                    />
                    {t('eligibility.citizen_no')}
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-full"
                disabled={loading || !age}
              >
                {loading ? t('eligibility.checking') : t('eligibility.check_btn')}
              </button>
            </form>
          ) : (
            <div className={`eligibility-result ${result}`}>
              {result === 'eligible' ? (
                <>
                  <div className="result-icon success animate-bounce"><CheckCircle size={48} /></div>
                  <h3>{t('eligibility.eligible_title')}</h3>
                  <p>{t('eligibility.eligible_desc')}</p>
                  <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">
                    {t('eligibility.register_now')}
                  </a>
                </>
              ) : (
                <>
                  <div className="result-icon error"><XCircle size={48} /></div>
                  <h3>{t(`eligibility.${result}`)}</h3>
                  <p>{t(`eligibility.${result}_desc`)}</p>
                </>
              )}
              
              <button onClick={reset} className="btn btn-ghost mt-4">
                {t('eligibility.try_again')}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
