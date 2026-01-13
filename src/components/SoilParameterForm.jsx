import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const SoilParameterForm = ({
  onSubmit,
  districtClimate = {},
  forecastClimate = null,
  districtInfo = null,
}) => {
  const { t } = useTranslation();

  const [touched, setTouched] = useState(false);

  const requiredFieldsList = [
    'nitrogen',
    'phosphorus',
    'potassium',
    'ph_level',
    'temperature',
    'rainfall',
    'humidity',
    'soil_moisture',
  ];

  const [formData, setFormData] = useState({
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    ph_level: '',
    soil_type: '',
    soil_moisture: 'medium',
    temperature: '',
    rainfall: '',
    humidity: '',
  });

  const isFormValid = requiredFieldsList.every((key) => {
    const v = formData[key];
    return v !== '' && v !== null && v !== undefined;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Auto-fill weather parameters from forecastClimate
  useEffect(() => {
    if (!forecastClimate) return;

    setFormData((prev) => {
      const newData = { ...prev };
      let updated = false;

      const newTemp = forecastClimate.temperature ?? prev.temperature;
      const newRain = forecastClimate.rainfall ?? prev.rainfall;
      const newHum = forecastClimate.humidity ?? prev.humidity;

      if (newTemp !== prev.temperature) {
        newData.temperature =
          newTemp !== null && newTemp !== undefined && newTemp !== ''
            ? parseFloat(newTemp).toFixed(1)
            : '';
        updated = true;
      }
      if (newRain !== prev.rainfall) {
        newData.rainfall =
          newRain !== null && newRain !== undefined && newRain !== ''
            ? parseFloat(newRain).toFixed(1)
            : '';
        updated = true;
      }
      if (newHum !== prev.humidity) {
        newData.humidity =
          newHum !== null && newHum !== undefined && newHum !== ''
            ? parseFloat(newHum).toFixed(0)
            : '';
        updated = true;
      }

      return updated ? newData : prev;
    });
  }, [forecastClimate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isFormValid) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>🌱 {t('soil_climate_parameters')}</h3>

      <div style={styles.grid}>
        <div style={styles.formGroup}>
          <label>{t('nitrogen_label')}</label>
          <input
            type="number"
            name="nitrogen"
            value={formData.nitrogen}
            onChange={handleChange}
            placeholder="0-300"
            style={styles.input}
            className={touched && !formData.nitrogen ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>{t('phosphorus_label')}</label>
          <input
            type="number"
            name="phosphorus"
            value={formData.phosphorus}
            onChange={handleChange}
            placeholder="0-100"
            style={styles.input}
            className={touched && !formData.phosphorus ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>{t('potassium_label')}</label>
          <input
            type="number"
            name="potassium"
            value={formData.potassium}
            onChange={handleChange}
            placeholder="0-300"
            style={styles.input}
            className={touched && !formData.potassium ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>{t('ph_level_label')}</label>
          <input
            type="number"
            name="ph_level"
            value={formData.ph_level}
            onChange={handleChange}
            placeholder="5.5-8.5"
            step="0.1"
            style={styles.input}
            className={touched && !formData.ph_level ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>
            {t('temperature_label_full')}
            <small style={{ color: '#4caf50', fontWeight: 'bold' }}>
              {forecastClimate?.temperature ? ' 🌡️ LIVE' : ' (no live data)'}
            </small>
          </label>
          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
            placeholder="0-50"
            step="0.1"
            style={{
              ...styles.input,
              backgroundColor: forecastClimate?.temperature ? '#e8f5e9' : '#fff',
              borderColor: forecastClimate?.temperature ? '#4caf50' : '#ddd',
            }}
            className={touched && !formData.temperature ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>
            {t('rainfall_label_full')}
            <small style={{ color: '#4caf50', fontWeight: 'bold' }}>
              {forecastClimate?.rainfall ? ' 🌧️ LIVE' : ' (no live data)'}
            </small>
          </label>
          <input
            type="number"
            name="rainfall"
            value={formData.rainfall}
            onChange={handleChange}
            placeholder="0-2000"
            step="0.1"
            style={{
              ...styles.input,
              backgroundColor: forecastClimate?.rainfall ? '#e8f5e9' : '#fff',
              borderColor: forecastClimate?.rainfall ? '#4caf50' : '#ddd',
            }}
            className={touched && !formData.rainfall ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>
            {t('humidity_label_full')}
            <small style={{ color: '#4caf50', fontWeight: 'bold' }}>
              {forecastClimate?.humidity ? ' 💧 LIVE' : ' (no live data)'}
            </small>
          </label>
          <input
            type="number"
            name="humidity"
            value={formData.humidity}
            onChange={handleChange}
            placeholder="0-100"
            max="100"
            step="0.1"
            style={{
              ...styles.input,
              backgroundColor: forecastClimate?.humidity ? '#e8f5e9' : '#fff',
              borderColor: forecastClimate?.humidity ? '#4caf50' : '#ddd',
            }}
            className={touched && !formData.humidity ? 'input-error-blink' : ''}
          />
        </div>

        <div style={styles.formGroup}>
          <label>{t('soil_moisture_label')}</label>
          <select
            name="soil_moisture"
            value={formData.soil_moisture}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="low">{t('soil_moisture_low', 'Low')}</option>
            <option value="medium">{t('soil_moisture_medium', 'Medium')}</option>
            <option value="high">{t('soil_moisture_high', 'High')}</option>
          </select>
        </div>
      </div>

      {/* validate and blink empty required fields */}
      <button
        type="submit"
        disabled={!isFormValid}
        style={{
          ...styles.submitButton,
          opacity: isFormValid ? 1 : 0.6,
          cursor: isFormValid ? 'pointer' : 'not-allowed',
        }}
      >
        🎯 {t('get_crop_recommendations')}
      </button>
    </form>
  );
};

const styles = {
  form: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '20px',
    backgroundColor: '#fafafa',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px',
    marginBottom: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  input: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '14px',
    marginTop: '5px',
    color: '#000',
    backgroundColor: '#fff',
  },
  submitButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#2196F3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px',
  },
};

export default SoilParameterForm;
