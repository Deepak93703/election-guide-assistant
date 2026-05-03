import { useTranslation } from 'react-i18next';
import { FileText, Check, X } from 'lucide-react';
import './DocumentsSection.css';

export default function DocumentsSection() {
  const { t } = useTranslation();

  return (
    <section id="documents" className="documents-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge badge-primary">📄 Requirements</div>
          <h2 className="section-title">{t('documents.title')}</h2>
          <p className="section-subtitle mx-auto">{t('documents.subtitle')}</p>
        </div>

        <div className="grid-2">
          {/* Registration Docs */}
          <div className="card documents-card documents-card--register">
            <div className="documents-icon"><FileText size={24} /></div>
            <h3>{t('documents.for_registration')}</h3>
            
            <div className="document-list valid-list">
              <h4><Check size={16} /> {t('documents.valid')}</h4>
              <ul>
                <li>Aadhaar Card</li>
                <li>Passport</li>
                <li>Driving License</li>
                <li>PAN Card</li>
                <li>Birth Certificate (for age proof)</li>
                <li>Utility Bills (for address proof)</li>
              </ul>
            </div>
          </div>

          {/* Voting Docs */}
          <div className="card documents-card documents-card--vote">
            <div className="documents-icon"><FileText size={24} /></div>
            <h3>{t('documents.for_voting')}</h3>
            
            <div className="document-list valid-list">
              <h4><Check size={16} /> {t('documents.valid')}</h4>
              <ul>
                <li><strong>Voter ID Card (EPIC) - Primary</strong></li>
                <li>Aadhaar Card</li>
                <li>Passport</li>
                <li>Driving License</li>
                <li>PAN Card</li>
                <li>MGNREGA Job Card</li>
              </ul>
            </div>
            
            <div className="document-list invalid-list">
              <h4><X size={16} /> {t('documents.invalid')}</h4>
              <ul>
                <li>Photocopies of any document</li>
                <li>Digital copies on phone (unless via DigiLocker in some states)</li>
                <li>Expired IDs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
