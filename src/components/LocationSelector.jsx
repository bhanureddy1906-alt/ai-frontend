import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocationData } from '../hooks/useLocationData';

const LocationSelector = ({ onDistrictSelected, onLocationSelected }) => {
  const {
    districts,
    regions,
    loading,
    error,
    findNearestDistrict,
    filterByRegion,
    getDistrictDetails,
  } = useLocationData();

  const { t } = useTranslation();

  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [detectedDistrict, setDetectedDistrict] = useState(null);

  const handleGPS = () => {
    if (!navigator.geolocation) {
      alert(t('geolocation_not_supported'));
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const nearest = await findNearestDistrict(latitude, longitude);
          const details = await getDistrictDetails(nearest.id);

          setDetectedDistrict(details);
          setSelectedDistrict(details.id);

          onLocationSelected?.({ latitude, longitude });
          onDistrictSelected?.(details.id, details);
        } catch (err) {
          alert(t('gps_error_generic', 'Error finding nearest district'));
        } finally {
          setGpsLoading(false);
        }
      },
      (err) => {
        alert(`GPS Error: ${err.message}`);
        setGpsLoading(false);
      }
    );
  };

  const handleRegionChange = async (region) => {
    setSelectedRegion(region);
    setSelectedDistrict('');
    await filterByRegion(region);
  };

  const handleDistrictChange = async (districtId) => {
    setSelectedDistrict(districtId);
    const details = await getDistrictDetails(districtId);
    setDetectedDistrict(details);
    onDistrictSelected?.(districtId, details);
  };

  const translateRegionName = (name) => {
    if (!name) return name;
    const key =
      'region_' +
      name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const translated = t(key);
    return translated === key ? name : translated;
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>📍 {t('select_location_title')}</h3>

      {error && <div style={styles.error}>{error}</div>}

      <button
        onClick={handleGPS}
        disabled={gpsLoading || loading}
        style={styles.gpsButton}
      >
        {gpsLoading ? `🔄 ${t('getting_location')}` : `📍 ${t('use_gps_button')}`}
      </button>

      {detectedDistrict && (
        <div style={styles.detectedBox}>
          {t('auto_detected_district')}: <strong>{detectedDistrict.name}</strong>
          <div style={styles.detectedSub}>
            {t('region_label')}: {translateRegionName(detectedDistrict.region)}
            {detectedDistrict.distance_km != null && (
              <> · ~{detectedDistrict.distance_km} km</>
            )}
          </div>
        </div>
      )}

      <div style={styles.formGroup}>
        <label>{t('select_region_label')}:</label>
        <select
          value={selectedRegion}
          onChange={(e) => handleRegionChange(e.target.value)}
          disabled={loading}
          style={styles.select}
        >
          <option value="">{t('all_regions_option')}</option>
          {regions.map((region) => (
            <option
              key={region.name}
              value={region.name}
              style={{ color: '#000', backgroundColor: '#fff' }}
            >
              {translateRegionName(region.name)}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.formGroup}>
        <label>{t('select_district')}:</label>
        <select
          value={selectedDistrict}
          onChange={(e) => handleDistrictChange(e.target.value)}
          disabled={loading || districts.length === 0}
          style={styles.select}
        >
          <option value="">{t('select_district_placeholder')}</option>
          {districts.map((d) => (
            <option
              key={d.id}
              value={d.id}
              style={{ color: '#000', backgroundColor: '#fff' }}
            >
              {d.name} ({d.kannada_name})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '20px',
    backgroundColor: '#f9f9f9',
  },
  title: {
    margin: '0 0 15px 0',
  },
  formGroup: {
    marginBottom: '15px',
  },
  select: {
    width: '100%',
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    marginTop: '5px',
    fontSize: '14px',
    color: '#000',
    backgroundColor: '#fff',
  },
  gpsButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '10px',
    fontWeight: 'bold',
  },
  error: {
    backgroundColor: '#f8d7da',
    padding: '10px',
    borderRadius: '4px',
    color: '#000',
    marginBottom: '10px',
  },
  detectedBox: {
    backgroundColor: '#e8f5e9',
    borderRadius: '6px',
    padding: '10px',
    marginBottom: '15px',
    fontSize: '14px',
  },
  detectedSub: {
    fontSize: '12px',
    color: '#555',
    marginTop: '4px',
  },
};

export default LocationSelector;
