// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './i18n';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Weather from './pages/Weather';
import CropRecommendation from './pages/CropRecommendation';
import MarketPrice from './pages/MarketPrice';
import ApiDiagnostics from './components/ApiDiagnostics';
import Header from './components/Header';

function App() {
  return (
    <Router>
      {/* Top agriculture header with logo */}
      <Header />

      {/* Main navigation bar */}
      <Navbar />

      {/* Page routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/crop" element={<CropRecommendation />} />
        <Route path="/market" element={<MarketPrice />} />
        <Route path="/diagnostics" element={<ApiDiagnostics />} />
      </Routes>
    </Router>
  );
}

export default App;
