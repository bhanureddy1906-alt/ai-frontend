import React from 'react';
import { useTranslation } from 'react-i18next';
import { cropKannadaMap } from '../utils/cropKannadaMap';

const CropCard = ({ crop, season, onViewDetails }) => {
  const { t, i18n } = useTranslation();

  console.log('CropCard crop:', crop, 'i18n.language=', i18n.language);

  const getSuitabilityColor = (suitability) => {
    if (suitability >= 90) return '#4CAF50';
    if (suitability >= 70) return '#8BC34A';
    if (suitability >= 50) return '#FF9800';
    return '#f44336';
  };

  // Backend: { crop, confidence_score, rank, soil_analysis, ... }
  const rawName = crop.crop || crop.name || crop.label || 'Unknown crop';
  const lowerKey = rawName.toLowerCase().trim();

  const englishName = rawName;
  const kannadaName =
    crop.kannada_name ||
    cropKannadaMap[lowerKey] ||
    cropKannadaMap[rawName] ||
    '';

  // Use Kannada when language is kn; otherwise English, but show the other in brackets
  const primaryName =
    i18n.language === 'kn' && kannadaName ? kannadaName : englishName;

  const secondaryName =
    i18n.language === 'kn'
      ? englishName && englishName !== primaryName
        ? englishName
        : ''
      : kannadaName && kannadaName !== primaryName
      ? kannadaName
      : '';

  const score =
    crop.confidence_score != null
      ? crop.confidence_score
      : crop.suitability != null
      ? crop.suitability / 100
      : 0.75;

  const suitability = Math.round(score * 100);
  const borderColor = getSuitabilityColor(suitability);

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(crop);
    } else {
      console.log('Crop details:', crop);
    }
  };

  return (
    <div
      style={{
        ...styles.card,
        borderLeftColor: borderColor,
      }}
    >
      <div style={styles.header}>
        <h4 style={styles.cropName}>
          {primaryName}
          {secondaryName && (
            <span style={styles.kannada}> ({secondaryName})</span>
          )}
        </h4>
        <div
          style={{
            ...styles.suitabilityBadge,
            backgroundColor: borderColor,
          }}
        >
          {suitability}%
        </div>
      </div>

      <div style={styles.content}>
        {crop.rank != null && (
          <p>
            <strong>{t('modal_rank', 'Rank')}:</strong> {crop.rank}
          </p>
        )}

        {crop.area_ha && (
          <p>
            <strong>{t('modal_area', 'Area')}:</strong>{' '}
            {crop.area_ha.toLocaleString()} ha
          </p>
        )}

        {crop.yield_kg_ha && (
          <p>
            <strong>{t('modal_yield', 'Yield')}:</strong>{' '}
            {crop.yield_kg_ha} kg/ha
          </p>
        )}

        {crop.seasonal_requirements && (
          <div>
            <p>
              <strong>{t('modal_rainfall_range', 'Rainfall')}:</strong>{' '}
              {crop.seasonal_requirements.rainfall?.min}-
              {crop.seasonal_requirements.rainfall?.max} mm
            </p>
            <p>
              <strong>{t('modal_temperature_range', 'Temperature')}:</strong>{' '}
              {crop.seasonal_requirements.min_temperature}°C -{' '}
              {crop.seasonal_requirements.max_temperature}°C
            </p>
            {crop.seasonal_requirements.notes && (
              <p style={styles.notes}>{crop.seasonal_requirements.notes}</p>
            )}
          </div>
        )}

        {crop.soil_analysis && (
          <div>
            <p>
              <strong>{t('modal_soil_match', 'Soil match')}:</strong>{' '}
              {crop.soil_analysis.match_reason}
            </p>
          </div>
        )}
      </div>

      <button style={styles.detailsButton} onClick={handleViewDetails}>
        {t('view_details', 'View Details')} →
      </button>
    </div>
  );
};

const styles = {
  card: {
    padding: '15px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    borderLeft: '4px solid #2196F3',
    marginBottom: '15px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  cropName: {
    margin: '0',
  },
  kannada: {
    fontSize: '12px',
    color: '#666',
    marginLeft: '5px',
  },
  suitabilityBadge: {
    padding: '5px 10px',
    borderRadius: '20px',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '12px',
  },
  content: {
    fontSize: '14px',
    color: '#333',
    marginBottom: '10px',
  },
  notes: {
    fontStyle: 'italic',
    color: '#666',
    marginTop: '10px',
  },
  detailsButton: {
    width: '100%',
    padding: '8px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
  },
};

export default CropCard;
