# Frontend API Connection Troubleshooting Guide

## ✅ What I Fixed

### 1. **Environment Variable Mismatch**
- **Issue**: `.env` file uses `REACT_APP_BACKEND_URL` but API service was looking for `REACT_APP_API_URL`
- **Fix**: Updated `src/services/api.js` to accept both variable names
- **File**: `src/services/api.js` (line 8)

```javascript
// Now supports both:
const API_BASE_URL = process.env.REACT_APP_API_URL || process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';
```

### 2. **Created Diagnostic Tools**
- `src/utils/apiTest.js` - Browser console test functions
- `src/components/ApiDiagnostics.jsx` - Visual diagnostics component

---

## 🔍 How to Test the API Connection

### Option 1: Browser Console (Easiest)
1. Start your frontend: `npm start`
2. Open browser DevTools (F12)
3. Go to Console tab
4. Run any of these commands:

```javascript
// Test backend connection
window.apiTest.testBackendConnection()

// Test login
window.apiTest.testLoginEndpoint('9876543210', 'test123')

// Test registration
window.apiTest.testRegisterEndpoint('9876543210', 'test123', 'John Doe', 'en')

// Run all tests
window.apiTest.runAllTests()
```

### Option 2: Use Diagnostics Component
Add this to any page to test:
```jsx
import ApiDiagnostics from '../components/ApiDiagnostics';

// Then in your component:
<ApiDiagnostics />
```

---

## 📋 Configuration Checklist

- [ ] Backend server is running
- [ ] `.env` file has correct backend URL:
  ```env
  REACT_APP_BACKEND_URL=https://ai-farmer-assistant-backend.onrender.com
  ```
  or locally:
  ```env
  REACT_APP_BACKEND_URL=http://localhost:8000
  ```
- [ ] Backend has CORS enabled (check for these headers):
  - `Access-Control-Allow-Origin`
  - `Access-Control-Allow-Methods`
  - `Access-Control-Allow-Headers`

---

## 🔧 API Endpoints Integrated

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/auth/login` | User login | No |
| POST | `/auth/register` | New user registration | No |
| POST | `/auth/forgot-password` | Reset password | No |
| POST | `/auth/change-password` | Change password (logged in) | Yes |
| GET | `/auth/profile` | Get user profile | Yes |
| PUT | `/auth/update-profile` | Update profile | Yes |
| POST | `/predict/next-month` | Get 30-day forecast | Yes |
| GET | `/predict/specific-date/{date}` | Get specific date prediction | Yes |
| GET | `/health` | Health check | No |

---

## 🚨 Common Issues & Solutions

### "Cannot GET /auth/login"
- Backend endpoint doesn't exist
- Check backend is running at correct URL
- Verify backend routes are correctly defined

### CORS Error: "Access to XMLHttpRequest blocked"
Backend needs to enable CORS. Add to backend:
```python
# For FastAPI
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 401 Unauthorized / Invalid Token
- Token not sent in `Authorization: Bearer {token}` header
- Token expired
- Check `localStorage` for stored token:
  ```javascript
  localStorage.getItem('farmer_auth_token')
  ```

### Response shows wrong data structure
- Backend response format doesn't match frontend expectations
- Check API response has these fields:
  - `access_token` (for login/register)
  - `farmer` (user object with name, phone_number, etc.)
  - `detail` (for error messages)

---

## 📝 Files Modified

- ✅ `src/services/api.js` - Fixed environment variable
- ✅ `src/utils/apiTest.js` - Added test functions
- ✅ `src/components/ApiDiagnostics.jsx` - Added diagnostics component
- ✅ `.env.example` - Created template file

---

## 🎯 Next Steps

1. Run `npm start` to start the dev server
2. Open browser console and run: `window.apiTest.runAllTests()`
3. Check the output for any failures
4. Share the console output if you're still having issues

---

## 📞 Quick Debug Commands

```javascript
// Check current API URL
console.log(process.env.REACT_APP_API_URL)
console.log(process.env.REACT_APP_BACKEND_URL)

// Check stored token
console.log(localStorage.getItem('farmer_auth_token'))

// Check stored farmer profile
console.log(JSON.parse(localStorage.getItem('farmer_profile')))

// Clear all stored data (logout)
localStorage.clear()
```
