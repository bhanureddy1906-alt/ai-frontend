import React from 'react';
import { useTranslation } from 'react-i18next';

const SeasonSelector = ({ selectedSeason, onSeasonChange }) => {
  const { t } = useTranslation();

  const seasons = [
    {
      id: 'kharif',
      titleKey: 'season_kharif',
      subKey: 'season_kharif_months',
      icon: '🌧️',
      color: '#4CAF50'
    },
    {
      id: 'rabi',
      titleKey: 'season_rabi',
      subKey: 'season_rabi_months',
      icon: '❄️',
      color: '#2196F3'
    },
    {
      id: 'summer',
      titleKey: 'season_summer',
      subKey: 'season_summer_months',
      icon: '☀️',
      color: '#FF9800'
    }
  ];

  return (
    <div style={styles.container}>
      <h3>🗓️ {t('select_season')}</h3>
      <div style={styles.grid}>
        {seasons.map(season => (
          <button
            key={season.id}
            onClick={() => onSeasonChange(season.id)}
            style={{
              ...styles.seasonButton,
              backgroundColor: selectedSeason === season.id ? season.color : '#f0f0f0',
              color: selectedSeason === season.id ? 'white' : 'black'
            }}
          >
            <div style={styles.icon}>{season.icon}</div>
            <div style={styles.name}>{t(season.titleKey)}</div>
            <small>{t(season.subKey)}</small>
          </button>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginBottom: '20px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px'
  },
  seasonButton: {
    padding: '15px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    textAlign: 'center',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  },
  icon: {
    fontSize: '24px',
    marginBottom: '5px'
  },
  name: {
    fontSize: '14px',
    marginBottom: '5px'
  }
};

export default SeasonSelector;