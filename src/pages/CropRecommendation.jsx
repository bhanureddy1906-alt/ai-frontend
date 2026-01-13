import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LocationSelector from '../components/LocationSelector';
import SeasonSelector from '../components/SeasonSelector';
import SoilParameterForm from '../components/SoilParameterForm';
import CropCard from '../components/CropCard';
import { useSeasonalCropRecommendations } from '../hooks/useSeasonalCropRecommendations';
import { getForecast } from '../services/api';
import CropDetailsModal from '../components/CropDetailsModal';


const CropRecommendation = () => {
  const {
    recommendations,
    selectedSeason,
    setSelectedSeason,
    loading,
    error,
    fetchRecommendations,
  } = useSeasonalCropRecommendations();

  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "en";

  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [districtInfo, setDistrictInfo] = useState(null);
  const [forecastClimate, setForecastClimate] = useState(null);
  const [forecastLoading, setForecastLoading] = useState(false);
  const [gpsLocation, setGpsLocation] = useState(null);

  // modal state
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleDistrictSelected = async (districtId, districtData) => {
    setSelectedDistrict(districtId);
    setDistrictInfo(districtData);
    setForecastClimate(null);
  };

  // Fetch live weather as soon as district (or its coords / GPS) is known
  useEffect(() => {
    const fetchDistrictWeather = async () => {
      if (!districtInfo) {
        console.log('🔎 No districtInfo yet, skipping weather fetch');
        return;
      }

      console.log('🚀 Weather effect triggered for districtInfo:', districtInfo);

      try {
        setForecastLoading(true);

        // Prefer district coordinates, otherwise fall back to GPS
        const latRaw =
          districtInfo.latitude ??
          districtInfo.lat ??
          (districtInfo.center && districtInfo.center.lat) ??
          gpsLocation?.latitude;
        const lonRaw =
          districtInfo.longitude ??
          districtInfo.lon ??
          (districtInfo.center && districtInfo.center.lon) ??
          gpsLocation?.longitude;

        const lat = typeof latRaw === 'string' ? parseFloat(latRaw) : latRaw;
        const lon = typeof lonRaw === 'string' ? parseFloat(lonRaw) : lonRaw;

        if (!lat || !lon || Number.isNaN(lat) || Number.isNaN(lon)) {
          console.warn('No valid coordinates available for district or GPS:', {
            districtInfo,
            gpsLocation,
          });
          setForecastLoading(false);
          return;
        }

        console.log('🔍 Fetching weather for district', {
          name: districtInfo.name,
          lat,
          lon,
        });

        // Call frontend API helper -> backend /api/weather
        let weather = null;
        try {
          const res = await getForecast(lat, lon, districtInfo.name);
          weather = res;
          console.log('🌦 Weather response:', weather);
        } catch (err) {
          console.error('Weather API helper error:', err);
          setForecastClimate(null);
          setForecastLoading(false);
          return;
        }

        // Normalize to UI shape
        setForecastClimate({
          temperature:
            weather.temperature ?? weather.temp ?? weather.avg_temperature ?? null,
          humidity:
            weather.humidity ?? weather.hum ?? weather.avg_humidity ?? null,
          rainfall:
            weather.rainfall ?? weather.rain ?? weather.avg_rainfall ?? null,
          season: weather.season ?? null,
          source: weather.source ?? 'backend',
        });

        setForecastLoading(false);
      } catch (err) {
        console.error('Error fetching district weather:', err);
        setForecastClimate(null);
        setForecastLoading(false);
      }
    };

    fetchDistrictWeather();
  }, [districtInfo, gpsLocation]);

  const handleFormSubmit = async (formData) => {
    try {
      await fetchRecommendations({
        ...formData,
        district_id: selectedDistrict,
      });
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    }
  };

  const handleViewCropDetails = (crop) => {
    setSelectedCrop(crop);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedCrop(null);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>{t('app_title')}</h1>
        <p>{t('app_subtitle')}</p>
      </header>

      <main style={styles.content}>
        <div style={styles.column}>
          <LocationSelector
            onDistrictSelected={(id, data) => handleDistrictSelected(id, data)}
            onLocationSelected={(loc) => {
              console.log('Location:', loc);
              setGpsLocation(loc);
            }}
          />

          {districtInfo && (
            <div style={styles.districtCard}>
              <h3>📍 {districtInfo.name}</h3>
              <p>
                {t('region_label')}: {districtInfo.region}
              </p>

              {forecastLoading && (
                <div
                  style={{
                    ...styles.forecastBadge,
                    backgroundColor: '#ff9800',
                  }}
                >
                  ⏳ {t('loading_forecast')}
                </div>
              )}

              <p>
                🌡️ {t('temperature_label')}:{' '}
                {forecastClimate?.temperature != null
                  ? `${forecastClimate.temperature.toFixed(1)}°C`
                  : t('fetching_temperature')}
              </p>
              <p>
                💧 {t('humidity_label')}:{' '}
                {forecastClimate?.humidity != null
                  ? `${forecastClimate.humidity.toFixed(0)}%`
                  : t('fetching_humidity')}
              </p>
              <p>
                🌧️ {t('rainfall_label')}:{' '}
                {forecastClimate?.rainfall != null
                  ? `${forecastClimate.rainfall.toFixed(1)}mm`
                  : t('fetching_rainfall')}
              </p>

              {forecastClimate ? (
                <div style={styles.forecastBadge}>
                  ✅ {t('live_forecast_loaded')} ({forecastClimate.source})
                </div>
              ) : (
                <p style={{ fontSize: '12px', color: '#666' }}>
                  {t('waiting_forecast')}
                </p>
              )}
            </div>
          )}

          <SeasonSelector
            selectedSeason={selectedSeason}
            onSeasonChange={setSelectedSeason}
          />

          <SoilParameterForm
            onSubmit={handleFormSubmit}
            districtClimate={districtInfo?.climate}
            forecastClimate={forecastClimate}
            districtInfo={districtInfo}
          />
        </div>

        <div style={styles.column}>
          {error && <div style={styles.errorMessage}>{error}</div>}

          {loading && (
            <div style={styles.loading}>{t('loading_recommendations')}</div>
          )}

          {recommendations.length > 0 && (
            <div>
              <h3>
                ✅{' '}
                {t('recommended_crops_for', {
                  season: selectedSeason.toUpperCase(),
                })}
              </h3>
              {recommendations.map((crop, idx) => (
                <CropCard
                  key={idx}
                  crop={crop}
                  season={selectedSeason}
                  onViewDetails={handleViewCropDetails}
                />
              ))}
            </div>
          )}

          {!loading && recommendations.length === 0 && selectedDistrict && (
            <div style={styles.noResults}>{t('no_results_message')}</div>
          )}
        </div>
      </main>

      {/* Need Help Section */}
      <div style={styles.helpSection}>
        <div style={styles.helpContainer}>
          <h4 style={styles.helpTitle}>
            {currentLang === "kn" ? "ಸಹಾಯ ಬೇಕೇ?" : "Need Help?"}
          </h4>
          <p style={styles.helpText}>
            {currentLang === "kn"
              ? "ಬೆಳೆ ಸಿಫಾರಿಶ ಅಥವಾ ಪ್ರಶ್ನೆಗಳಿಗಾಗಿ, ನಮ್ಮ ಸಹಾಯ ವಿಭಾಗದೊಂದಿಗೆ ಸಂಪರ್ಕ ಮಾಡಿ:"
              : "For queries about crop recommendations or predictions, contact our support:"}
          </p>
          <div style={styles.phoneContainer}>
            <span style={styles.phoneIcon}>📞</span>
            <span style={styles.phoneNumber}>1800-123-4567</span>
          </div>
        </div>
      </div>

      <CropDetailsModal
        open={isDetailsOpen}
        crop={selectedCrop}
        onClose={handleCloseDetails}
      />
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#2c5f2d',
    color: 'white',
    padding: '30px 20px',
    textAlign: 'center',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
    flex: 1,
    width: '100%',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
  },
  districtCard: {
    padding: '15px',
    backgroundColor: '#e8f5e9',
    borderRadius: '8px',
    marginBottom: '20px',
    border: '1px solid #c8e6c9',
  },
  forecastBadge: {
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#4caf50',
    color: 'white',
    borderRadius: '20px',
    fontSize: '14px',
    alignSelf: 'flex-start',
    fontWeight: 'bold',
  },
  errorMessage: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  loading: {
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#666',
  },
  noResults: {
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#999',
  },

  // Help Section Styles
  helpSection: {
    marginTop: 'auto',
    backgroundColor: '#f5f5f5',
    padding: '40px 20px 20px',
  },
  helpContainer: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#e8f5e9',
    borderRadius: '8px',
    padding: '20px',
    borderLeft: '4px solid #2c5f2d',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  helpTitle: {
    color: '#2c5f2d',
    fontWeight: 'bold',
    marginBottom: '10px',
    fontSize: '16px',
  },
  helpText: {
    color: '#555',
    marginBottom: '15px',
    fontSize: '14px',
  },
  phoneContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#2c5f2d',
  },
  phoneIcon: {
    fontSize: '20px',
  },
  phoneNumber: {
    color: '#1a3a1a',
  },
};

export default CropRecommendation;
