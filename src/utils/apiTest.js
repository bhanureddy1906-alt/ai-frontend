/**
 * API Diagnostics & Test Suite
 * Run this to check if the frontend can communicate with the backend
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://crop-backend-1-ps3z.onrender.com';

console.log('=== Frontend API Diagnostics ===');
console.log(`API_BASE_URL: ${API_BASE_URL}`);
console.log(`Environment: ${process.env.NODE_ENV}`);
console.log(`REACT_APP_API_URL: ${process.env.REACT_APP_API_URL}`);

/**
 * Test 1: Check if backend is reachable
 */
export async function testBackendConnection() {
  console.log('\n📡 Test 1: Checking Backend Connection...');
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Backend is reachable!');
      console.log('Response:', data);
      return { success: true, data };
    } else {
      console.error(`❌ Backend returned ${response.status}`);
      return { success: false, status: response.status };
    }
  } catch (err) {
    console.error('❌ Cannot reach backend:', err.message);
    console.error('Make sure your backend is running at:', API_BASE_URL);
    return { success: false, error: err.message };
  }
}

/**
 * Test 2: Test Login endpoint
 */
export async function testLoginEndpoint(phone, password) {
  console.log('\n🔐 Test 2: Testing Login Endpoint...');
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone_number: phone, password }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Login endpoint works!');
      console.log('Token received:', data.access_token ? '✓ Yes' : '✗ No');
      console.log('Farmer data:', data.farmer);
      return { success: true, data };
    } else {
      console.error('❌ Login failed:', data.detail || 'Unknown error');
      return { success: false, error: data.detail };
    }
  } catch (err) {
    console.error('❌ Login request failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Test 3: Test Register endpoint
 */
export async function testRegisterEndpoint(phone, password, name, language) {
  console.log('\n📝 Test 3: Testing Register Endpoint...');
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone_number: phone, password, name, language }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Register endpoint works!');
      console.log('Token received:', data.access_token ? '✓ Yes' : '✗ No');
      console.log('Farmer data:', data.farmer);
      return { success: true, data };
    } else {
      console.error('❌ Registration failed:', data.detail || 'Unknown error');
      return { success: false, error: data.detail };
    }
  } catch (err) {
    console.error('❌ Register request failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Test 4: Test Forecast endpoint (requires token)
 */
export async function testForecastEndpoint(token, latitude, longitude, location) {
  console.log('\n🌤️ Test 4: Testing Forecast Endpoint...');
  try {
    const response = await fetch(`${API_BASE_URL}/predict/next-month`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ latitude, longitude, location }),
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Forecast endpoint works!');
      console.log('Predictions received:', data.data?.predictions?.length || 0, 'days');
      return { success: true, data };
    } else {
      console.error('❌ Forecast failed:', data.detail || 'Unknown error');
      return { success: false, error: data.detail };
    }
  } catch (err) {
    console.error('❌ Forecast request failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Test 5: Test Profile endpoint (requires token)
 */
export async function testProfileEndpoint(token) {
  console.log('\n👤 Test 5: Testing Profile Endpoint...');
  try {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Profile endpoint works!');
      console.log('Farmer Profile:', data);
      return { success: true, data };
    } else {
      console.error('❌ Profile fetch failed:', data.detail || 'Unknown error');
      return { success: false, error: data.detail };
    }
  } catch (err) {
    console.error('❌ Profile request failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Test 6: Check CORS headers
 */
export async function testCORSHeaders() {
  console.log('\n🔗 Test 6: Checking CORS Headers...');
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'OPTIONS',
    });

    console.log('CORS Headers:');
    console.log('Access-Control-Allow-Origin:', response.headers.get('Access-Control-Allow-Origin') || '✗ Not set');
    console.log('Access-Control-Allow-Methods:', response.headers.get('Access-Control-Allow-Methods') || '✗ Not set');
    console.log('Access-Control-Allow-Headers:', response.headers.get('Access-Control-Allow-Headers') || '✗ Not set');
    
    return { success: true };
  } catch (err) {
    console.error('❌ CORS check failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Run all tests
 */
export async function runAllTests() {
  console.log('\n╔═══════════════════════════════════════╗');
  console.log('║  Frontend API Diagnostic Test Suite  ║');
  console.log('╚═══════════════════════════════════════╝');

  const results = {
    connection: await testBackendConnection(),
    cors: await testCORSHeaders(),
  };

  console.log('\n╔═══════════════════════════════════════╗');
  console.log('║           Test Summary                ║');
  console.log('╚═══════════════════════════════════════╝');
  console.log('Connection:', results.connection.success ? '✅ PASS' : '❌ FAIL');
  console.log('CORS:', results.cors.success ? '✅ PASS' : '❌ FAIL');

  if (!results.connection.success) {
    console.error('\n⚠️  Backend is not reachable. Make sure:');
    console.error('1. Backend server is running');
    console.error(`2. Backend is accessible at: ${API_BASE_URL}`);
    console.error('3. REACT_APP_API_URL environment variable is set correctly (if needed)');
  }

  return results;
}

// Export for use in browser console
if (typeof window !== 'undefined') {
  window.apiTest = {
    testBackendConnection,
    testLoginEndpoint,
    testRegisterEndpoint,
    testForecastEndpoint,
    testProfileEndpoint,
    testCORSHeaders,
    runAllTests,
  };
  console.log('\n💡 Tips: Use window.apiTest.runAllTests() in browser console to run tests');
}
