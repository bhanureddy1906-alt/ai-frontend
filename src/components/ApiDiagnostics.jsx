import React, { useState } from 'react';

/**
 * API Diagnostics Component
 * Use this to test API connectivity in the browser
 */
const ApiDiagnostics = () => {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(false);
  const [testPhone, setTestPhone] = useState('9876543210');
  const [testPassword, setTestPassword] = useState('test123');
  const [testLat, setTestLat] = useState('13.30');
  const [testLon, setTestLon] = useState('77.40');
  const [testLocation, setTestLocation] = useState('huliyurdurga_nelamangala');

  const API_BASE_URL = process.env.REACT_APP_API_URL || process.env.REACT_APP_BACKEND_URL || 'https://crop-backend-1-ps3z.onrender.com';

  const testConnection = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();
      setResults(prev => ({
        ...prev,
        connection: { success: response.ok, status: response.status, data }
      }));
    } catch (err) {
      setResults(prev => ({
        ...prev,
        connection: { success: false, error: err.message }
      }));
    }
    setLoading(false);
  };

  const testLogin = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: testPhone, password: testPassword }),
      });
      const data = await response.json();
      setResults(prev => ({
        ...prev,
        login: { success: response.ok, status: response.status, data }
      }));
    } catch (err) {
      setResults(prev => ({
        ...prev,
        login: { success: false, error: err.message }
      }));
    }
    setLoading(false);
  };

  const testWeatherRealtime = async () => {
    setLoading(true);
    try {
      const url = `${API_BASE_URL}/weather/realtime?lat=${testLat}&lon=${testLon}&location=${encodeURIComponent(testLocation)}`;
      const response = await fetch(url);
      const data = await response.json();
      setResults(prev => ({
        ...prev,
        realtime: { success: response.ok, status: response.status, url, data }
      }));
    } catch (err) {
      setResults(prev => ({
        ...prev,
        realtime: { success: false, error: err.message }
      }));
    }
    setLoading(false);
  };

  const testPredictNextMonth = async () => {
    setLoading(true);
    try {
      const payload = {
        latitude: parseFloat(testLat),
        longitude: parseFloat(testLon),
        lat: parseFloat(testLat),
        lon: parseFloat(testLon),
        location: testLocation,
        location_display: 'Test Location',
        taluk: 'Nelamangala',
        taluk_slug: 'nelamangala'
      };
      const response = await fetch(`${API_BASE_URL}/predict/next-month`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      setResults(prev => ({
        ...prev,
        prediction: { success: response.ok, status: response.status, payload, data }
      }));
    } catch (err) {
      setResults(prev => ({
        ...prev,
        prediction: { success: false, error: err.message }
      }));
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>🔧 API Diagnostics</h1>
      <p><strong>Backend URL:</strong> {API_BASE_URL}</p>

      <div style={{ marginBottom: '20px' }}>
        <h3>Connection Test</h3>
        <button onClick={testConnection} disabled={loading}>
          {loading ? 'Testing...' : 'Test Backend Connection'}
        </button>
        {results.connection && (
          <pre style={{ backgroundColor: results.connection.success ? '#d4edda' : '#f8d7da', padding: '10px', borderRadius: '5px', maxHeight: '200px', overflow: 'auto' }}>
            {JSON.stringify(results.connection, null, 2)}
          </pre>
        )}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Login Test</h3>
        <div>
          <input
            type="text"
            placeholder="Phone"
            value={testPhone}
            onChange={(e) => setTestPhone(e.target.value)}
            style={{ padding: '5px', marginRight: '10px' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={testPassword}
            onChange={(e) => setTestPassword(e.target.value)}
            style={{ padding: '5px', marginRight: '10px' }}
          />
          <button onClick={testLogin} disabled={loading}>
            {loading ? 'Testing...' : 'Test Login'}
          </button>
        </div>
        {results.login && (
          <pre style={{ backgroundColor: results.login.success ? '#d4edda' : '#f8d7da', padding: '10px', borderRadius: '5px', maxHeight: '200px', overflow: 'auto' }}>
            {JSON.stringify(results.login, null, 2)}
          </pre>
        )}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Weather Realtime Test</h3>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Latitude"
            value={testLat}
            onChange={(e) => setTestLat(e.target.value)}
            style={{ padding: '5px', marginRight: '10px', width: '100px' }}
          />
          <input
            type="text"
            placeholder="Longitude"
            value={testLon}
            onChange={(e) => setTestLon(e.target.value)}
            style={{ padding: '5px', marginRight: '10px', width: '100px' }}
          />
          <input
            type="text"
            placeholder="Location"
            value={testLocation}
            onChange={(e) => setTestLocation(e.target.value)}
            style={{ padding: '5px', marginRight: '10px', width: '200px' }}
          />
          <button onClick={testWeatherRealtime} disabled={loading}>
            {loading ? 'Testing...' : 'Test Realtime Weather'}
          </button>
        </div>
        {results.realtime && (
          <pre style={{ backgroundColor: results.realtime.success ? '#d4edda' : '#f8d7da', padding: '10px', borderRadius: '5px', maxHeight: '300px', overflow: 'auto' }}>
            {JSON.stringify(results.realtime, null, 2)}
          </pre>
        )}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Prediction Test (Next Month)</h3>
        <button onClick={testPredictNextMonth} disabled={loading}>
          {loading ? 'Testing...' : 'Test Prediction Endpoint'}
        </button>
        {results.prediction && (
          <pre style={{ backgroundColor: results.prediction.success ? '#d4edda' : '#f8d7da', padding: '10px', borderRadius: '5px', maxHeight: '300px', overflow: 'auto' }}>
            {JSON.stringify(results.prediction, null, 2)}
          </pre>
        )}
      </div>

      <div style={{ backgroundColor: '#e7f3ff', padding: '15px', borderRadius: '5px' }}>
        <h4>Common Issues:</h4>
        <ul>
          <li><strong>Cannot connect:</strong> Backend is not running or wrong URL</li>
          <li><strong>CORS error:</strong> Backend needs CORS headers configured</li>
          <li><strong>401 Unauthorized:</strong> Invalid token or credentials</li>
          <li><strong>404 Not Found:</strong> Endpoint doesn't exist on backend</li>
          <li><strong>Weather realtime fails:</strong> Check coordinates and location parameter</li>
          <li><strong>Prediction fails:</strong> Model file may not exist for the location</li>
        </ul>
      </div>
    </div>
  );
};

export default ApiDiagnostics;
