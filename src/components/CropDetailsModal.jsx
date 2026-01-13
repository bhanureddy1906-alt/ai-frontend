// src/components/CropDetailsModal.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { cropKannadaMap } from '../utils/cropKannadaMap';

const backdropStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: '#fff',
  borderRadius: '8px',
  padding: '20px',
  maxWidth: '480px',
  width: '90%',
  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '10px',
};

const closeButtonStyle = {
  border: 'none',
  background: 'transparent',
  fontSize: '20px',
  cursor: 'pointer',
};

const CropDetailsModal = ({ open, crop, onClose }) => {
  const { t, i18n } = useTranslation();

  if (!open || !crop) return null;

  // Normalize crop name and get Kannada equivalent
  const rawName = crop.crop || crop.name || crop.label || 'Crop';
  const lowerKey = rawName.toLowerCase().trim();
  const englishName = rawName;
  const kannadaName =
    crop.kannada_name ||
    cropKannadaMap[lowerKey] ||
    cropKannadaMap[rawName] ||
    '';

  const title =
    i18n.language === 'kn' && kannadaName ? kannadaName : englishName;

  const score =
    crop.confidence_score != null
      ? crop.confidence_score
      : crop.probability != null
      ? crop.probability
      : null;

  return (
    <div style={backdropStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0 }}>
            {title}{' '}
            {kannadaName && title !== kannadaName && (
              <span style={{ fontSize: '12px', color: '#666' }}>
                ({kannadaName})
              </span>
            )}
          </h3>
          <button style={closeButtonStyle} onClick={onClose}>
            ×
          </button>
        </div>

        <div style={{ fontSize: '14px', color: '#333' }}>
          {crop.rank != null && (
            <p>
              <strong>{t('modal_rank', 'Rank')}:</strong> {crop.rank}
            </p>
          )}

          {score != null && (
            <p>
              <strong>{t('modal_model_score', 'Model score')}:</strong>{' '}
              {(score * 100).toFixed(1)}%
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
            <>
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
                <p style={{ fontStyle: 'italic' }}>
                  {crop.seasonal_requirements.notes}
                </p>
              )}
            </>
          )}

          {crop.soil_analysis && (
            <>
              <p>
                <strong>{t('modal_soil_match', 'Soil match')}:</strong>{' '}
                {crop.soil_analysis.match_reason}
              </p>
              {crop.soil_analysis.notes && (
                <p style={{ fontStyle: 'italic' }}>
                  {crop.soil_analysis.notes}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropDetailsModal;
