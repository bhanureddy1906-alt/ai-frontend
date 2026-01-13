import { useState, useEffect } from 'react';
import { locationAPI } from '../services/api';

export const useLocationData = () => {
  const [districts, setDistricts] = useState([]);
  const [regions, setRegions] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [districtsRes, regionsRes] = await Promise.all([
          locationAPI.getAllDistricts(),
          locationAPI.getRegions()
        ]);

        setDistricts(districtsRes.districts);
        setRegions(regionsRes.regions);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching location data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const filterByRegion = async (region) => {
    if (!region) {
      try {
        const res = await locationAPI.getAllDistricts();
        setDistricts(res.districts);
      } catch (err) {
        setError(err.message);
      }
      return;
    }

      try {
        setLoading(true);
        const res = await locationAPI.getDistrictsByRegion(region);
        setDistricts(res.districts);
      setSelectedRegion(region);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const findNearestDistrict = async (latitude, longitude) => {
    try {
      setLoading(true);
      const res = await locationAPI.findNearestDistrict(latitude, longitude);
      setSelectedDistrict(res);
      setError(null);
      return res;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getDistrictDetails = async (districtId) => {
    try {
      setLoading(true);
      const res = await locationAPI.getDistrictById(districtId);
      setSelectedDistrict(res);
      setError(null);
      return res;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    districts,
    regions,
    selectedDistrict,
    selectedRegion,
    loading,
    error,
    filterByRegion,
    findNearestDistrict,
    getDistrictDetails
  };
};