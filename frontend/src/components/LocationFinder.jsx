import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Navigation, Map as MapIcon, Loader2 } from 'lucide-react';
import './LocationFinder.css';

export default function LocationFinder() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  
  // Mock polling booths data
  const MOCK_BOOTHS = [
    { id: 1, name: 'Govt. Primary School, Sector 4', distance: '0.8', status: 'open' },
    { id: 2, name: 'Community Center, Block B', distance: '1.2', status: 'open' },
    { id: 3, name: 'City High School', distance: '2.5', status: 'open' }
  ];

  const handleDetectLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError(t('location.permission_denied'));
      setLoading(false);
      return;
    }

    // Simulate location fetch for demo
    setTimeout(() => {
      setLocation({ lat: 28.6139, lng: 77.2090 }); // Mock coordinates (New Delhi)
      setLoading(false);
    }, 1500);

    /* Real implementation:
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLoading(false);
      },
      (err) => {
        setError(t('location.permission_denied'));
        setLoading(false);
      }
    );
    */
  };

  return (
    <section id="location" className="location-section section-padding-sm">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge badge-warning">📍 Local</div>
          <h2 className="section-title">{t('location.title')}</h2>
          <p className="section-subtitle mx-auto">{t('location.subtitle')}</p>
        </div>

        <div className="location-container">
          {!location && !loading && (
            <div className="location-prompt card text-center">
              <div className="location-prompt-icon animate-bounce">
                <MapPin size={48} />
              </div>
              <h3>Find Booths Near You</h3>
              <p>We need your location to show the nearest polling stations.</p>
              <button 
                className="btn btn-primary mt-4" 
                onClick={handleDetectLocation}
              >
                <Navigation size={18} />
                {t('location.detect_btn')}
              </button>
              {error && <p className="location-error mt-4">{error}</p>}
            </div>
          )}

          {loading && (
            <div className="location-loading card text-center">
              <Loader2 size={48} className="animate-spin text-primary" />
              <p className="mt-4">{t('location.searching')}</p>
            </div>
          )}

          {location && !loading && (
            <div className="grid-2">
              <div className="location-map card">
                <div className="map-placeholder">
                  <MapIcon size={64} className="text-muted" />
                  <p>Interactive Map</p>
                  <small>Map integration goes here (Google Maps / Mapbox)</small>
                </div>
              </div>

              <div className="location-results">
                <h3 className="mb-4">Nearby Booths</h3>
                <div className="booth-list">
                  {MOCK_BOOTHS.map(booth => (
                    <div key={booth.id} className="booth-card card">
                      <div className="booth-info">
                        <h4>{booth.name}</h4>
                        <p className="booth-distance">
                          <MapPin size={14} /> {booth.distance} {t('location.km')} {t('location.distance')}
                        </p>
                      </div>
                      <div className="booth-actions">
                        <span className={`badge badge-success`}>
                          {t(`location.${booth.status}`)}
                        </span>
                        <button className="btn btn-sm btn-secondary mt-2 w-full">
                          {t('location.directions')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button 
                  className="btn btn-ghost mt-4 w-full"
                  onClick={() => setLocation(null)}
                >
                   Try Another Location
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
