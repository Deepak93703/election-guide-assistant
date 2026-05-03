import { useTranslation } from 'react-i18next';
import { Calendar, CheckCircle, Clock } from 'lucide-react';
import './TimelineSection.css';

const PHASES = [
  { key: 'phase1', date: 'March 16', status: 'completed' },
  { key: 'phase2', date: 'April 4', status: 'completed' },
  { key: 'phase3', date: 'April 19 - June 1', status: 'active' },
  { key: 'phase4', date: 'June 4', status: 'upcoming' },
];

export default function TimelineSection() {
  const { t } = useTranslation();

  return (
    <section id="timeline" className="timeline-section section-padding-sm">
      <div className="container">
        <div className="section-header">
          <div className="badge badge-warning">📅 Schedule</div>
          <h2 className="section-title">{t('timeline.title')}</h2>
          <p className="section-subtitle">{t('timeline.subtitle')}</p>
        </div>

        <div className="timeline-container">
          {PHASES.map((phase, index) => (
            <div key={index} className={`timeline-item ${phase.status}`}>
              <div className="timeline-marker">
                {phase.status === 'completed' ? <CheckCircle size={20} /> : 
                 phase.status === 'active' ? <Clock size={20} className="animate-spin" /> : 
                 <Calendar size={20} />}
              </div>
              <div className="timeline-content card">
                <h3 className="timeline-title">{t(`timeline.${phase.key}`)}</h3>
                <p className="timeline-date">{phase.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
