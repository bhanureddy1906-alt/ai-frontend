import { useState } from 'react';
import { cropAPI } from '../services/api';

export const useSeasonalCropRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState('kharif');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecommendations = async (params) => {
    try {
      setLoading(true);

      const res = await cropAPI.recommendCrops({
        ...params,
        season: selectedSeason,
      });

      console.log('🌾 Raw crop recommend response:', res);

      // Your backend returns { best_crop, confidence_score, top_5_crops, soil_analysis }
      const list = res.top_5_crops || [];

      setRecommendations(list);
      setError(null);
      return res;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching recommendations:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSeasonalRequirements = async (cropName) => {
    try {
      const res = await cropAPI.getSeasonalRequirements(cropName);
      return res;
    } catch (err) {
      console.error('Error fetching seasonal requirements:', err);
      throw err;
    }
  };

  return {
    recommendations,
    selectedSeason,
    setSelectedSeason,
    loading,
    error,
    fetchRecommendations,
    getSeasonalRequirements,
  };
};
