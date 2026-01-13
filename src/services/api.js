/**
 * Frontend Integration Code for Farmer Assistant Auth & Forecast API
 * Works with React, Vue, or vanilla JavaScript
 */

// ==================== Configuration ====================

// Crop & weather backend (crop suggestion, districts, regions, weather)
let API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  'https://crop-backend-1-ps3z.onrender.com';

// Log the resolved API base so production builds can be diagnosed in console
try {
  if (typeof console !== 'undefined' && console.info) {
    console.info('Resolved API_BASE_URL =', API_BASE_URL);
  }
} catch (e) {}

// Farmer auth backend (login, register, profile, etc.)
const AUTH_API_BASE_URL =
  process.env.REACT_APP_BACKEND_URL ||
  'https://farmer-backend-ld9p.onrender.com';

const TOKEN_KEY = 'farmer_auth_token';
const FARMER_KEY = 'farmer_profile';

// ==================== Helper Functions ====================

/**
 * Store token and farmer profile in localStorage
 */
function saveAuth(token, farmer) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(FARMER_KEY, JSON.stringify(farmer));
}

/**
 * Get stored auth token
 */
function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get stored farmer profile
 */
function getFarmer() {
  const data = localStorage.getItem(FARMER_KEY);
  return data ? JSON.parse(data) : null;
}

/**
 * Clear auth (logout)
 */
function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(FARMER_KEY);
}

/**
 * Generic API request for crop/weather/location services
 * Uses crop backend (API_BASE_URL)
 */
async function apiRequest(endpoint, method = 'GET', body) {
  const headers = {
    'Content-Type': 'application/json',
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const fullUrl = `${API_BASE_URL}${endpoint}`;
  console.log(`📡 API Request: ${method} ${fullUrl}`, body ? '\n   Body:' : '', body);

  let response;
  try {
    response = await fetch(fullUrl, options);
  } catch (fetchErr) {
    console.error('❌ Network error while fetching', fullUrl, fetchErr);
    throw new Error(fetchErr.message || 'Network error');
  }

  console.log(`📊 API Response: ${response.status} ${response.statusText}`);

  if (!response.ok) {
    let errorData = {};
    try {
      errorData = await response.json();
    } catch (e) {
      errorData = { detail: await response.text() };
    }
    console.error('❌ API Error Response:', errorData);
    throw new Error(errorData.detail || `API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Auth-specific API request
 * Uses farmer auth backend (AUTH_API_BASE_URL)
 */
async function authRequest(endpoint, method = 'GET', body) {
  const headers = {
    'Content-Type': 'application/json',
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const fullUrl = `${AUTH_API_BASE_URL}${endpoint}`;
  console.log(`🔑 Auth Request: ${method} ${fullUrl}`, body ? '\n   Body:' : '', body);

  const response = await fetch(fullUrl, options);

  console.log(`🔐 Auth Response: ${response.status} ${response.statusText}`);

  if (!response.ok) {
    let errorData = {};
    try {
      errorData = await response.json();
    } catch (e) {
      errorData = { detail: await response.text() };
    }
    console.error('❌ Auth Error Response:', errorData);
    throw new Error(errorData.detail || `API error: ${response.status}`);
  }

  return response.json();
}

// ==================== AUTH ENDPOINTS ====================

/**
 * REGISTER: Create new farmer account
 * Required: phone_number (10 digits), password
 * Optional: name, language
 */
async function registerFarmer(phoneNumber, password, name, language) {
  const response = await authRequest('/auth/register', 'POST', {
    phone_number: phoneNumber,
    password: password,
    name: name || null,
    language: language || 'en',
  });

  saveAuth(response.access_token, response.farmer);
  return response;
}

/**
 * LOGIN: Authenticate farmer
 * Required: phone_number (10 digits), password
 */
async function loginFarmer(phoneNumber, password) {
  const response = await authRequest('/auth/login', 'POST', {
    phone_number: phoneNumber,
    password: password,
  });

  saveAuth(response.access_token, response.farmer);
  return response;
}

/**
 * LOGOUT: Clear stored authentication
 */
function logoutFarmer() {
  clearAuth();
}

/**
 * GET PROFILE: Fetch current farmer's profile (requires token)
 */
async function getProfile() {
  return authRequest('/auth/profile', 'GET');
}

/**
 * UPDATE PROFILE: Update farmer's profile (requires token)
 * Optional: name, language, preferred_taluk, preferred_hobli
 */
async function updateProfile(name, language, preferredTaluk, preferredHobli) {
  const body = {};
  if (name !== undefined) body.name = name;
  if (language !== undefined) body.language = language;
  if (preferredTaluk !== undefined) body.preferred_taluk = preferredTaluk;
  if (preferredHobli !== undefined) body.preferred_hobli = preferredHobli;

  const response = await authRequest('/auth/update-profile', 'PUT', body);
  saveAuth(getToken(), response);
  return response;
}

/**
 * CHANGE PASSWORD: Update farmer's password (requires token)
 * Required: oldPassword (current password), newPassword (new password)
 */
async function changePassword(oldPassword, newPassword) {
  return authRequest('/auth/change-password', 'POST', {
    old_password: oldPassword,
    new_password: newPassword,
  });
}

/**
 * FORGOT PASSWORD: Reset password without login
 * Required: phoneNumber, newPassword
 */
async function forgotPassword(phoneNumber, newPassword) {
  console.log('🔐 Forgot Password Request:');
  console.log('  URL:', `${AUTH_API_BASE_URL}/auth/forgot-password`);
  console.log('  Payload:', { phone_number: phoneNumber, new_password: newPassword });

  try {
    const response = await authRequest('/auth/forgot-password', 'POST', {
      phone_number: phoneNumber,
      new_password: newPassword,
    });
    console.log('✅ Forgot Password Response:', response);
    return response;
  } catch (error) {
    console.error('❌ Forgot Password Error:', error);
    throw error;
  }
}

/**
 * VERIFY TOKEN: Check if current token is valid (requires token)
 */
async function verifyToken() {
  return authRequest('/auth/verify-token', 'POST');
}

// ==================== FORECAST ENDPOINTS ====================

/**
 * GET 30-DAY FORECAST / live weather for crop suggestion
 * Uses crop backend: GET /api/weather?lat=..&lon=..&region=..
 */
async function getForecast(latitude, longitude, location) {
  const params = new URLSearchParams();
  if (latitude != null) params.append('lat', latitude);
  if (longitude != null) params.append('lon', longitude);
  if (location) params.append('region', location);

  return apiRequest(`/api/weather?${params.toString()}`, 'GET');
}

/**
 * GET PREDICTION FOR SPECIFIC DATE
 * Required: date (YYYY-MM-DD format, within next 30 days)
 * Optional: latitude, longitude, location
 */
async function getPredictionForDate(date, latitude, longitude, location) {
  const params = new URLSearchParams();
  if (latitude !== undefined) params.append('latitude', latitude.toString());
  if (longitude !== undefined) params.append('longitude', longitude.toString());
  if (location !== undefined) params.append('location', location);

  return apiRequest(`/predict/specific-date/${date}?${params.toString()}`, 'GET');
}

// ==================== INFO ENDPOINTS ====================

/**
 * GET MODEL INFO
 */
async function getModelInfo() {
  return apiRequest('/info/model', 'GET');
}

/**
 * GET LOCATION INFO
 */
async function getLocationInfo() {
  return apiRequest('/info/location', 'GET');
}

/**
 * HEALTH CHECK (crop backend)
 */
async function healthCheck() {
  return apiRequest('/health', 'GET');
}

// ==================== EXPORT ====================

export {
  // Auth
  registerFarmer,
  loginFarmer,
  logoutFarmer,
  getProfile,
  updateProfile,
  changePassword,
  forgotPassword,
  verifyToken,
  // Forecast
  getForecast,
  getPredictionForDate,
  // Info
  getModelInfo,
  getLocationInfo,
  healthCheck,
  // Helpers
  getToken,
  getFarmer,
  clearAuth,
  // Config
  API_BASE_URL,
  AUTH_API_BASE_URL,
  TOKEN_KEY,
  FARMER_KEY,
  // Crop helper (defined later in this file)
};

// ==================== LOCATION & CROP APIS ====================

// Location APIs (crop backend)
export const locationAPI = {
  getAllDistricts: () => apiRequest('/districts', 'GET'),
  getDistrictById: async (districtId) => {
    const candidates = [
      `/districts/${districtId}`,
      `/districts/${districtId}/details`,
      `/districts/details/${districtId}`,
    ];
    for (const p of candidates) {
      try {
        return await apiRequest(p, 'GET');
      } catch (err) {
        // try next
      }
    }
    return apiRequest(`/districts/${districtId}`, 'GET');
  },
  getRegions: () => apiRequest('/regions', 'GET'),
  getDistrictsByRegion: (region) =>
    apiRequest(`/districts/by-region/${region}`, 'GET'),
  findNearestDistrict: (latitude, longitude) =>
    apiRequest('/location/find-nearest', 'POST', {
      latitude,
      longitude,
      lat: latitude,
      lon: longitude,
    }),
  searchDistrict: (query) =>
    apiRequest(`/location/search?query=${encodeURIComponent(query)}`, 'GET'),
};

// Crop APIs (crop backend)
export const cropAPI = {
  recommendCrops: async (params) => {
    const candidates = [
      '/crop/recommend',
      '/crops/recommend',
      '/crops/recommendations',
      '/crop/recommendations',
    ];
    for (const path of candidates) {
      try {
        return await apiRequest(path, 'POST', params);
      } catch (err) {
        if (!/Not Found|404/.test(err.message)) throw err;
      }
    }
    return apiRequest('/crop/recommend', 'POST', params);
  },
  getSeasonalRequirements: (cropName) =>
    apiRequest(`/crop/${cropName}/seasonal-requirements`, 'GET'),
  getCropDetails: (cropName, districtId) =>
    apiRequest(
      `/crop/${cropName}/details?district=${encodeURIComponent(districtId)}`,
      'GET'
    ),
  searchCrops: (query) =>
    apiRequest(`/crop/search?query=${encodeURIComponent(query)}`, 'GET'),
};
