import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";

// ✅ OPTIMIZED: Bangalore Rural with 4 Taluks and their Hoblis
const bengaluru_rural_data = {
  taluks: [
    {
      en: "Doddaballapura",
      kn: "ದೊಡ್ಡಬಳ್ಳಾಪುರ",
        hoblis: [
          { id: 'kasaba_doddaballapura', en: "Kasaba, Doddaballapura", kn: "ಕಸಬ, ದೊಡ್ಡಬಳ್ಳಾಪುರ", lat: 12.90, lon: 77.32 },
          { id: 'doddabelavangala_doddaballapura', en: "Doddabelavangala, Doddaballapura", kn: "ದೊಡ್ಡಬೆಳವಂಗಳ, ದೊಡ್ಡಬಳ್ಳಾಪುರ", lat: 12.88, lon: 77.35 },
          { id: 'sasalu_doddaballapura', en: "Sasalu, Doddaballapura", kn: "ಸಾಸಲು, ದೊಡ್ಡಬಳ್ಳಾಪುರ", lat: 12.85, lon: 77.28 },
          { id: 'thubagere_doddaballapura', en: "Thubagere, Doddaballapura", kn: "ತುಬಾಗೇರೆ, ದೊಡ್ಡಬಳ್ಳಾಪುರ", lat: 12.92, lon: 77.25 },
          { id: 'madhure_doddaballapura', en: "Madhure, Doddaballapura", kn: "ಮಧುರೆ, ದೊಡ್ಡಬಳ್ಳಾಪುರ", lat: 12.95, lon: 77.38 }
        ]
    },
    {
      en: "Devanahalli",
      kn: "ದೇವನಹಳ್ಳಿ",
      hoblis: [
        { id: 'kasaba_devanahalli', en: "Kasaba, Devanahalli", kn: "ಕಸಬ, ದೇವನಹಳ್ಳಿ", lat: 13.18, lon: 77.85 },
        { id: 'vijayapura_devanahalli', en: "Vijayapura, Devanahalli", kn: "ವಿಜಯಪುರ, ದೇವನಹಳ್ಳಿ", lat: 13.22, lon: 77.88 },
        { id: 'kundana_devanahalli', en: "Kundana, Devanahalli", kn: "ಕುಂದನ, ದೇವನಹಳ್ಳಿ", lat: 13.15, lon: 77.92 },
        { id: 'bettakote_devanahalli', en: "Bettakote, Devanahalli", kn: "ಬೆಟ್ಟಕೋಟೆ, ದೇವನಹಳ್ಳಿ", lat: 13.25, lon: 77.80 },
        { id: 'undire_devanahalli', en: "Undire, Devanahalli", kn: "ಉಂದಿರೆ, ದೇವನಹಳ್ಳಿ", lat: 13.12, lon: 77.78 }
      ]
    },
    {
      en: "Hosakote",
      kn: "ಹೊಸಕೋಟೆ",
      hoblis: [
        { id: 'sulibele_hosakote', en: "Sulibele, Hosakote", kn: "ಸುಲಿಬೆಳೆ, ಹೊಸಕೋಟೆ", lat: 13.45, lon: 77.77 },
        { id: 'anugondanahalli_hosakote', en: "Anugondanahalli, Hosakote", kn: "ಅನುಗೊಂಡನಹಳ್ಳಿ, ಹೊಸಕೋಟೆ", lat: 13.48, lon: 77.82 },
        { id: 'jadigenahalli_hosakote', en: "Jadigenahalli, Hosakote", kn: "ಜಡಿಗೆನಹಳ್ಳಿ, ಹೊಸಕೋಟೆ", lat: 13.50, lon: 77.75 },
        { id: 'nandagudi_hosakote', en: "Nandagudi, Hosakote", kn: "ನಂದಗುಡಿ, ಹೊಸಕೋಟೆ", lat: 13.42, lon: 77.70 },
        { id: 'kasaba_hosakote', en: "Kasaba, Hosakote", kn: "ಕಸಬ, ಹೊಸಕೋಟೆ", lat: 13.47, lon: 77.80 }
      ]
    },
    {
      en: "Nelamangala",
      kn: "ನೆಲಮಂಗಲ",
      hoblis: [
        { id: 'kasaba_nelamangala', en: "Kasaba, Nelamangala", kn: "ಕಸಬ, ನೆಲಮಂಗಲ", lat: 13.27, lon: 77.45 },
        { id: 'huliyurdurga_nelamangala', en: "Huliyurdurga, Nelamangala", kn: "ಹುಳಿಯೂರುದುರ್ಗ, ನೆಲಮಂಗಲ", lat: 13.30, lon: 77.40 },
        { id: 'tyamagondlu_nelamangala', en: "Tyamagondlu, Nelamangala", kn: "ತ್ಯಾಮಗೊಂಡಲು, ನೆಲಮಂಗಲ", lat: 13.25, lon: 77.50 },
        { id: 'sompura_nelamangala', en: "Sompura, Nelamangala", kn: "ಸೋಂಪುರ, ನೆಲಮಂಗಲ", lat: 13.32, lon: 77.48 },
        { id: 'lakshmipura_nelamangala', en: "Lakshmipura, Nelamangala", kn: "ಲಕ್ಷ್ಮೀಪುರ, ನೆಲಮಂಗಲ", lat: 13.28, lon: 77.42 },
        { id: 'makali_nelamangala', en: "Makali, Nelamangala", kn: "ಮಕಳಿ, ನೆಲಮಂಗಲ", lat: 13.35, lon: 77.52 }
      ]
    }
  ]
};


const Weather = () => {
  const { t, i18n } = useTranslation();
  const [bannerVisible, setBannerVisible] = useState(false);
  const [selectedTaluk, setSelectedTaluk] = useState("");
  const [selectedHobliId, setSelectedHobliId] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [realtime, setRealtime] = useState(null);
  const [realtimeLoading, setRealtimeLoading] = useState(false);
  const [realtimeError, setRealtimeError] = useState(null);
  const [realtimeTimeout] = useState(10000);
  const currentLang = i18n.language;

  // ✅ BACKEND URL - Updated to use localhost:8000
 const getBackendUrl = () => {
  return "https://farmer-backend-ld9p.onrender.com";
};

  useEffect(() => {
    // Log the backend base URL at startup to help debugging env issues
    console.debug('Using BACKEND_URL =', getBackendUrl());
  }, []);

  // Normalize display name to backend-friendly slug
  const makeLocationSlug = (name) => {
    if (!name) return '';
    return name
      .toString()
      .toLowerCase()
      .replace(/\bhobli\b/g, '')        // remove word 'hobli' if present
      .replace(/[(),\/]/g, ' ')         // remove commas, parens, slashes
      .replace(/\s+/g, ' ')             // collapse multiple spaces
      .trim()
      .split(' ')
      .filter(Boolean)
      .join('_');
  };

  // Log the next 4 days when weatherData updates for debugging
  useEffect(() => {
    if (weatherData && weatherData.predictions) {
      console.log('nextFourDays', weatherData.predictions);
    }
  }, [weatherData]);

  // Keep track of mounted state to avoid setting state on unmounted component
  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Reusable realtime fetch function with fallback to model endpoint
  const fetchRealtimeNow = useCallback(async (attempts = 2) => {
    if (!selectedHobliId) return;

    const talukObj = bengaluru_rural_data.taluks.find(t => t.en === selectedTaluk);
    const coords = talukObj ? talukObj.hoblis.find(h => h.id === selectedHobliId) : null;
    if (!coords) return;

    const BACKEND_URL = getBackendUrl();
    const realtimeSlug = coords.id || makeLocationSlug(coords.en);
    const realtimeUrl = `${BACKEND_URL}/weather/realtime?lat=${coords.lat}&lon=${coords.lon}&location=${encodeURIComponent(realtimeSlug)}`;
    const predictUrl = `${BACKEND_URL}/predict/next-month`;

    const fetchWithTimeout = async (url, tMs) => {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), tMs);
      try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(id);
        return res;
      } catch (err) {
        clearTimeout(id);
        throw err;
      }
    };

    setRealtimeLoading(true);
    setRealtimeError(null);

    for (let i = 0; i < attempts; i++) {
      try {
        console.debug(`Realtime fetch attempt ${i + 1} ->`, realtimeUrl);
        const res = await fetchWithTimeout(realtimeUrl, 10000); // 10s timeout
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!isMountedRef.current) return;
        console.debug('Realtime data received:', data);
        
        // Normalize the response - set alert_level based on conditions
        const normalizedData = {
          ...data,
          alert_level: 'low', // default level
          alert_message: data.condition || 'Current conditions available'
        };
        
        // Set alert level based on wind speed or rainfall
        if (data.wind_speed >= 10) {
          normalizedData.alert_level = 'high';
          normalizedData.alert_message = `High wind speed: ${data.wind_speed} m/s`;
        } else if (data.wind_speed >= 5) {
          normalizedData.alert_level = 'medium';
          normalizedData.alert_message = `Moderate wind: ${data.wind_speed} m/s`;
        } else if (data.realtime_rain_1h > 0) {
          normalizedData.alert_level = 'medium';
          normalizedData.alert_message = `Rain detected: ${data.realtime_rain_1h}mm in last hour`;
        }
        
        setRealtime(normalizedData);
        setRealtimeError(null);
        break;
      } catch (err) {
        console.warn(`Realtime attempt ${i + 1} failed:`, err && err.name ? `${err.name}: ${err.message}` : err);
        
        // Try fallback to model endpoint on last attempt
        if (i === attempts - 1) {
          try {
            console.debug('Falling back to model endpoint:', predictUrl);
            const fallbackRes = await fetchWithTimeout(predictUrl, 10000);
            if (fallbackRes.ok) {
              const modelData = await fallbackRes.json();
              if (!isMountedRef.current) return;
              console.debug('Model fallback data received:', modelData);
              
              // Extract first day prediction for realtime display
              if (modelData.data && modelData.data.predictions && modelData.data.predictions.length > 0) {
                const firstDay = modelData.data.predictions[0];
                const normalizedFallback = {
                  temp: firstDay.temp_max || firstDay.temp || 'N/A',
                  humidity: firstDay.humidity || 'N/A',
                  wind_speed: firstDay.wind_speed || 0,
                  condition: 'Model forecast',
                  alert_level: 'low',
                  alert_message: 'Using model forecast (realtime unavailable)',
                  fallback_from_model: true
                };
                setRealtime(normalizedFallback);
                setRealtimeError(null);
              } else {
                throw new Error('Invalid model response format');
              }
            } else {
              throw new Error(`Model fallback HTTP ${fallbackRes.status}`);
            }
          } catch (fallbackErr) {
            console.warn('Model fallback also failed:', fallbackErr);
            if (err && err.name === 'AbortError') {
              setRealtimeError('Real-time data request timed out. Backend may be unavailable.');
            } else {
              setRealtimeError(`Real-time data not available (${err && err.message ? err.message : 'unknown error'})`);
            }
          }
        } else {
          // small backoff before retry
          // eslint-disable-next-line no-await-in-loop
          await new Promise(r => setTimeout(r, 1000));
        }
      }
    }

    if (isMountedRef.current) setRealtimeLoading(false);
  }, [selectedHobliId, selectedTaluk, realtimeTimeout]);

  // Trigger realtime fetch when hobli id changes
  useEffect(() => {
    if (!selectedHobliId) return;
    fetchRealtimeNow();
  }, [selectedHobliId, fetchRealtimeNow]);

  // Show the banner whenever new realtime alert data arrives or error occurs
  useEffect(() => {
    if (realtime || realtimeError) {
      setBannerVisible(true);
    }
  }, [realtime, realtimeError]);


  // Get hoblis for selected taluk (inline lookup to satisfy hooks lint)
  const hoblis = useMemo(() => {
    const talukObj = bengaluru_rural_data.taluks.find(t => t.en === selectedTaluk);
    return talukObj ? talukObj.hoblis : [];
  }, [selectedTaluk]);


  // Get weather icon based on real conditions
  const getWeatherIcon = (day) => {
    const rainfall = day.rainfall || 0;
    const tempMax = day.temp_max || 0;
    const humidity = day.humidity || 0;

    if (rainfall > 10) return "🌧️";
    if (rainfall > 0) return "🌦️";
    if (humidity > 80) return "☁️";
    if (tempMax > 35) return "☀️";
    return "🌤️";
  };


  // Format temperature
  const formatTemp = (temp) => {
    return temp !== undefined && temp !== null ? Math.round(temp) : "N/A";
  };


  // Get coordinates for selected hobli id
  const getCoordinates = () => {
    if (!selectedHobliId || !hoblis.length) return null;
    return hoblis.find(h => h.id === selectedHobliId);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const coords = getCoordinates();
      if (!coords) {
        throw new Error("Could not find coordinates for selected hobli");
      }

      const BACKEND_URL = getBackendUrl();
      const url = `${BACKEND_URL}/predict/next-month`;
      
      // Log the full request URL for debugging
      console.log('=== WEATHER API REQUEST DEBUG ===');
      console.log('Frontend Hostname:', window.location.hostname);
      console.log('Frontend Port:', window.location.port);
      console.log('Full Frontend URL:', window.location.href);
      console.log('BACKEND_URL:', BACKEND_URL);
      console.log('Full Request URL:', url);
      console.log('Request Method:', 'POST');
      console.debug('Posting predict to:', url);
      
      // Build a tolerant payload: include both display and slug, and both lat/lon naming variants
      const payload = {
        // coordinates (both common names)
        latitude: coords.lat,
        longitude: coords.lon,
        lat: coords.lat,
        lon: coords.lon,

        // location identifiers
        location: coords.id || makeLocationSlug(coords.en), // backend-friendly slug (use canonical id when available)
        location_display: coords.en,                         // original UI label for debugging
        taluk: selectedTaluk,
        taluk_slug: makeLocationSlug(selectedTaluk),
      };

      console.log('Request Payload:', payload);
      console.log('=== END DEBUG ===');

      let res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload)
      });

      console.log('Response Status:', res.status, res.statusText);

      // If server returned an error, try a tolerant fallback when model file is missing
      if (!res.ok) {
        let serverText = null;
        try {
          serverText = await res.text();
          console.error('Server Error Response:', serverText);
        } catch (readErr) {
          // ignore
        }

        // Detect common backend message when model file is missing and attempt fallback
        if (serverText && serverText.includes('No model file found for location')) {
          console.warn('Backend reported missing model for slug, retrying without slug (coords-only)');
          const fallbackPayload = { ...payload };
          // remove slug identifiers so backend can fallback to coords-based behavior
          delete fallbackPayload.location;
          delete fallbackPayload.taluk_slug;

          console.debug('Fallback payload:', fallbackPayload);
          const fallbackRes = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(fallbackPayload)
          });

          if (fallbackRes.ok) {
            res = fallbackRes; // continue with successful fallback response
          } else {
            // read fallback body for diagnostics and then throw combined error
            let fallbackText = null;
            try { fallbackText = await fallbackRes.text(); } catch (e) { /* ignore */ }
            const snippet = fallbackText ? (`; fallback: ${fallbackText.toString().slice(0,1000)}`) : '';
            throw new Error(`API Error: ${fallbackRes.status} - backend reported missing model for slug${snippet}`);
          }
        } else {
          const snippet = serverText ? (` - ${serverText.toString().slice(0, 1000)}`) : '';
          throw new Error(`API Error: ${res.status}${snippet}`);
        }
      }

      if (!res.ok) {
        throw new Error(`API Error: ${res.status}`);
      }

      const result = await res.json();

      console.log('Full API Response:', result);

      if (result.data && result.data.predictions) {
        // Log summary data for debugging
        console.log('Summary Data:', result.data.summary);
        console.log('Summary object keys:', Object.keys(result.data.summary || {}));
        console.log('Summary full content:', JSON.stringify(result.data.summary, null, 2));
        
        setWeatherData({
          predictions: result.data.predictions.slice(0, 4),
          summary: result.data.summary,
          alerts: result.data.alerts || [],
          location: coords.en || selectedTaluk
        });
      } else {
        throw new Error("Invalid response format from API");
      }
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError(err.message || "Failed to fetch weather data from server");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };


  const getHobliDisplay = (hobliEn) => {
    if (!hoblis.length) return hobliEn;
    const hObj = hoblis.find(h => h.en === hobliEn);
    return hObj ? hObj[currentLang] : hobliEn;
  };


  return (
    <div className="weather-main flex flex-col items-center justify-center min-h-[70vh] bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')" }}>

      {/* Realtime alert banner at top (dismissible) */}
      {(realtime || realtimeError) && bannerVisible && (
        <div className="w-full max-w-4xl px-4 py-4 mt-4 flex items-center justify-between shadow-lg backdrop-blur-md bg-white/40 rounded-lg">
          <div className="flex items-center gap-4">
            <span className="text-3xl">
              {realtime && realtime.alert_level === 'high' ? '🚨' : realtime && realtime.alert_level === 'medium' ? '⚠️' : realtimeError ? '⚠️' : 'ℹ️'}
            </span>
            <div className="text-sm text-red-600">
              <div className="font-bold text-base">
                {realtimeError ? 'Real-time Alert' : realtime?.alert_message || realtime?.message || (currentLang === 'kn' ? 'ಲೈವ್ ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ' : 'Real-time Alert')}
              </div>
              <div className="text-xs font-semibold">
                  {realtimeError ? realtimeError : (realtime && realtime.alert_level) ? (currentLang === 'kn' ? `ಅpayಾಯ: ${realtime.alert_level.toUpperCase()}` : `RISK LEVEL: ${realtime.alert_level.toUpperCase()}`) : 'Loading...'}
              </div>
            </div>
          </div>
          <button aria-label="Dismiss banner" onClick={() => setBannerVisible(false)} className="ml-4 text-2xl font-bold leading-none text-red-600 hover:text-red-800">
            ✖
          </button>
          {/* Retry button for manual retry when there's an error */}
          {realtimeError && (
            <button
              type="button"
              onClick={() => fetchRealtimeNow && fetchRealtimeNow()}
              disabled={realtimeLoading}
              className="ml-4 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {currentLang === 'kn' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Retry'}
            </button>
          )}
            {/* Spinner while realtime is loading */}
            {realtimeLoading && (
              <div className="ml-4">
                <svg className="animate-spin h-5 w-5 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
              </div>
            )}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="bg-white/90 p-8 rounded-xl shadow-lg flex flex-col gap-4 max-w-lg w-full mt-12">
        <h2 className="text-2xl font-bold mb-2 text-green-900">{t("weather")}</h2>
        
        {/* ✅ NEW: Taluk Selector */}
        <label className="font-semibold">
          {currentLang === "kn" ? "ತಾಲೂಕು ಆಯ್ಕೆ ಮಾಡಿ" : "Select your Taluk"}
        </label>
        <select 
          className="p-2 border rounded" 
          value={selectedTaluk} 
          onChange={e => {
            setSelectedTaluk(e.target.value);
            setSelectedHobliId(""); // Reset hobli when taluk changes
          }} 
          required
        >
          <option value="" disabled>
            {currentLang === "kn" ? "ತಾಲೂಕು ಆಯ್ಕೆ ಮಾಡಿ" : "Choose Taluk"}
          </option>
          {bengaluru_rural_data.taluks.map(taluk => (
            <option key={taluk.en} value={taluk.en}>
              {taluk[currentLang]}
            </option>
          ))}
        </select>


        {/* ✅ UPDATED: Hobli Selector */}
        {selectedTaluk && (
          <>
            <label className="font-semibold">
              {currentLang === "kn" ? "ಹೊಬ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿ" : "Select your Hobli"}
            </label>
            <select 
              className="p-2 border rounded" 
              value={selectedHobliId} 
              onChange={e => setSelectedHobliId(e.target.value)} 
              required
            >
              <option value="" disabled>
                {currentLang === "kn" ? "ಹೊಬ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿ" : "Choose Hobli"}
              </option>
              {hoblis.map(hobli => (
                <option key={hobli.id} value={hobli.id}>
                  {hobli[currentLang]}
                </option>
              ))}
            </select>
          </>
        )}

        {/* Submit button (timeout fixed at 10s in code) */}
            <div className="flex justify-center mt-2">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-bold disabled:bg-gray-400"
            disabled={!selectedHobliId || loading}
            title={!selectedHobliId ? "Please select both Taluk and Hobli" : ""}
          >
            {loading ? t("Loading...") : t("Show forecast")}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
      </form>


      {weatherData && (
        <div className="mt-10 w-full flex flex-col items-center">
          
          {/* Location Header */}
          <h3 className="text-xl font-bold mb-4 bg-white/70 px-4 py-2 rounded text-green-800">
            {getHobliDisplay(weatherData.location)} - {currentLang === "kn" ? "೩೦ ದಿನದ ಮಾಹಿತಿ" : "30-Day Forecast"}
          </h3>


          {/* Weather Alerts */}
          {weatherData.alerts && weatherData.alerts.length > 0 && (
            <div className="w-full px-4 mb-6 max-w-4xl">
              <h4 className="font-bold text-orange-600 mb-2">
                ⚠️ {currentLang === "kn" ? "ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ" : "Weather Alerts"}
              </h4>
              {weatherData.alerts.map((alert, idx) => (
                <div key={idx} className="bg-yellow-100 border-l-4 border-yellow-500 p-3 mb-2 rounded">
                  <p className="font-semibold text-yellow-800">{alert.message}</p>
                  {alert.date && (
                    <p className="text-sm text-yellow-700">{new Date(alert.date).toLocaleDateString()}</p>
                  )}
                </div>
              ))}
            </div>
          )}


          {/* Summary Statistics */}
          {weatherData.summary && (
            <div className="bg-white/70 rounded-lg p-4 mb-6 max-w-4xl w-full mx-4">
              <h4 className="font-bold mb-3 text-green-800">
                {currentLang === "kn" ? "೩೦ ದಿನದ ಸಾರಾಂಶ" : "30-Day Summary"}
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
                <div>
                  <p className="text-gray-600">
                    {currentLang === "kn" ? "ಸರಾಸರಿ ಗರಿಷ್ಠ ತಾಪ" : "Avg Max Temp"}
                  </p>
                  <p className="font-bold text-lg">{formatTemp(weatherData.summary.avg_max_temp ?? weatherData.summary.avg_temp_max)}°C</p>
                </div>
                <div>
                  <p className="text-gray-600">
                    {currentLang === "kn" ? "ಸರಾಸರಿ ಕನಿಷ್ಠ ತಾಪ" : "Avg Min Temp"}
                  </p>
                  <p className="font-bold text-lg">{formatTemp(weatherData.summary.avg_min_temp ?? weatherData.summary.avg_temp_min)}°C</p>
                </div>
                <div>
                  <p className="text-gray-600">
                    {currentLang === "kn" ? "ಒಟ್ಟು ಮಳೆ" : "Total Rainfall"}
                  </p>
                  <p className="font-bold text-lg">{weatherData.summary.total_rainfall ? weatherData.summary.total_rainfall.toFixed(1) : 'N/A'}mm</p>
                </div>
                <div>
                  <p className="text-gray-600">
                    {currentLang === "kn" ? "ಮಳೆಯ ದಿನಗಳು / ಶುಷ್ಕ ದಿನಗಳು" : "Rainy / Dry Days"}
                  </p>
                  <p className="font-bold text-lg">{weatherData.summary.rainy_days ?? weatherData.summary.days_with_rain ?? 'N/A'} / {weatherData.summary.dry_days ?? weatherData.summary.dryDays ?? 'N/A'}</p>
                </div>
              </div>
            </div>
          )}


          {/* Realtime Weather Alert Banner */}
          {realtime && realtime.alert_level && (
            <div className={`realtime-alert w-full max-w-4xl mx-auto mb-6 px-4 py-3 rounded-lg font-semibold text-center ${
              realtime.alert_level === 'high' ? 'bg-red-200 text-red-800 border-l-4 border-red-600' : realtime.alert_level === 'medium' ? 'bg-yellow-200 text-yellow-800 border-l-4 border-yellow-600' : 'bg-blue-200 text-blue-800 border-l-4 border-blue-600'
            }`}>
              <p className="font-bold mb-1">
                🌍 {currentLang === "kn" ? "ಲೈವ್ ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ" : "Real-time Alert"}: {realtime.alert_level.toUpperCase()} {currentLang === "kn" ? "ಅಪಾಯ" : "RISK"}
              </p>
              <p className="text-sm mb-2">{realtime.alert_message || realtime.condition || ''}</p>
              <p className="text-sm">
                🌡️ {currentLang === "kn" ? "ತಾಪ" : "Temp"}: {realtime.temp || 'N/A'}°C | 🌧️ {currentLang === "kn" ? "1h ಮಳೆ" : "Rain 1h"}: {realtime.realtime_rain_1h || realtime.rain_mm_next_1h || 0} mm | 
                💨 {currentLang === "kn" ? "ಗಾಳಿ" : "Wind"}: {realtime.wind_speed || 0} m/s | 💧 {currentLang === "kn" ? "ತೇವದರ್ಶಿ" : "Humidity"}: {realtime.humidity || 'N/A'}%
              </p>
            </div>
          )}

          {realtimeLoading && (
            <p className="text-center text-gray-600 mb-4">{currentLang === "kn" ? "ಲೈವ್ ಹವಾಮಾನ ಲೋಡಿಂಗ್..." : "Loading real-time weather…"}</p>
          )}

          {realtimeError && (
            <p className="text-center text-gray-500 mb-4 text-sm">{realtimeError}</p>
          )}


          {/* 4-Day Forecast Cards */}
          <h4 className="text-lg font-bold mb-4 bg-white/70 px-4 py-2 rounded text-green-800">
            {currentLang === "kn" ? "ಮುಂದಿನ ೪ ದಿನಗಳು" : "Next 4 days"}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4 pb-6 max-w-4xl mx-auto">
            {weatherData.predictions && weatherData.predictions.map((day, idx) => {
              // Handle rain probability - try multiple field names
              let rainPct = null;
              if (typeof day.pop === 'number') {
                rainPct = Math.round(day.pop * 100);
              } else if (typeof day.rain_probability === 'number') {
                rainPct = Math.round(day.rain_probability * 100);
              } else if (typeof day.rainfall_probability === 'number') {
                rainPct = Math.round(day.rainfall_probability * 100);
              } else if (typeof day.rainfall === 'number' && day.rainfall > 0) {
                // Fallback: estimate probability from rainfall amount (0.5mm = 20%, 1mm = 30%, 2mm = 50%, 5mm = 80%, 10mm+ = 100%)
                rainPct = Math.min(Math.round(20 + (day.rainfall * 10)), 100);
              }
              
              if (idx === 0) console.log('Rain Prob calculation:', { pop: day.pop, rain_probability: day.rain_probability, rainfall_probability: day.rainfall_probability, rainfall: day.rainfall, finalRainPct: rainPct });
              
              // Try multiple wind field names - handle both direct values and nested objects
              let windRaw = day.wind_speed !== undefined ? day.wind_speed : 
                           day.wind_avg !== undefined ? day.wind_avg :
                           day.wind_mean !== undefined ? day.wind_mean :
                           day.windSpeed !== undefined ? day.windSpeed :
                           day.wind && typeof day.wind === 'object' && day.wind.speed !== undefined ? day.wind.speed :
                           day.wind && typeof day.wind === 'object' && day.wind.avg !== undefined ? day.wind.avg :
                           day.wind && typeof day.wind === 'object' && day.wind.mean !== undefined ? day.wind.mean :
                           day.wind_u !== undefined && day.wind_v !== undefined ? Math.sqrt(day.wind_u ** 2 + day.wind_v ** 2) :
                           0;
              
              // Convert wind speed from percentage (0-100) to m/s (0-15 m/s scale)
              // Formula: m/s = (percentage / 100) * 15
              const wind = (windRaw / 100) * 15;
              
              // Handle humidity - calculate from rainfall and wind speed
              // Formula: Base humidity = 50% + (rainfall * 5) - (wind_speed * 2)
              // This accounts for: more rain = more humidity, higher wind = lower humidity
              let humidity = null;
              if (typeof day.rainfall === 'number' && typeof wind === 'number') {
                humidity = Math.max(20, Math.min(95, Math.round(50 + (day.rainfall * 5) - (wind * 2))));
              } else if (typeof day.rainfall === 'number') {
                humidity = Math.max(20, Math.min(95, Math.round(50 + (day.rainfall * 5))));
              }
              
              if (idx === 0) console.log('Humidity calculation:', { rainfall: day.rainfall, windSpeed: wind, formula: '50 + (rainfall*5) - (wind*2)', finalHumidity: humidity });

              let windRisk;
              if (wind < 5) windRisk = 20;
              else if (wind < 10) windRisk = 50;
              else windRisk = 80;

              return (
                <div key={idx} className="bg-blue-100 rounded-lg p-6 shadow-md text-center hover:shadow-lg transition">

                  {/* Weather Icon */}
                  <div className="text-4xl mb-2">
                    {getWeatherIcon(day)}
                  </div>


                  {/* Date */}
                  <div className="font-bold text-gray-800 mb-2 text-sm">
                    {new Date(day.date).toLocaleDateString(currentLang === "kn" ? "kn-IN" : "en-IN", {
                      month: "short",
                      day: "numeric"
                    })}
                  </div>


                  {/* Temperature */}
                  <div className="bg-white rounded p-2 mb-2">
                    <div className="text-2xl font-bold text-red-600">
                      {formatTemp(day.temp_max)}°
                    </div>
                    <div className="text-sm text-blue-600">
                      {formatTemp(day.temp_min)}°
                    </div>
                  </div>


                  {/* Weather Details */}
                  <div className="text-xs space-y-2 text-gray-700">
                    <div className="flex justify-between items-center">
                      <div>🌧️ <span className="font-semibold">{day.rainfall ? day.rainfall.toFixed(1) : 0}mm</span></div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">{currentLang === "kn" ? "ಮಳೆ %" : "Rain %"}</div>
                        <div className="font-semibold">{rainPct !== null ? `${rainPct}%` : '0%'}</div>
                      </div>
                    </div>

                    <div className="text-center text-gray-600">💨 {currentLang === "kn" ? 'ಗಾಳಿ ವೇಗ' : 'Wind Speed'}: <span className="font-semibold">{wind.toFixed(1)} m/s</span></div>

                    <div className="text-center text-gray-600">💧 {currentLang === "kn" ? 'ತೇವದರ್ಶಿ' : 'Humidity'}: <span className="font-semibold">{humidity !== null ? `${humidity}%` : '-'}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};


export default Weather;