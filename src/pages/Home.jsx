import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import FarmerAuth from '../components/FarmerAuth';
import { getFarmer } from '../services/api';

const features = [
  {
    id: "weather",
    icon: "🌦️",
    color: "bg-blue-100",
    route: "/weather"
  },
  {
    id: "cropSuggestion",
    icon: "🌱",
    color: "bg-green-100",
    route: "/crop"
  },
  {
    id: "marketPrice",
    icon: "💹",
    color: "bg-yellow-100",
    route: "/market"
  }
];

const Home = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [farmer, setFarmer] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const loggedInFarmer = getFarmer();
    if (loggedInFarmer) {
      setFarmer(loggedInFarmer);
    }

    // Listen for logout event to clear farmer state
    const handleLogout = () => {
      setFarmer(null);
    };

    window.addEventListener('farmerLoggedOut', handleLogout);
    return () => window.removeEventListener('farmerLoggedOut', handleLogout);
  }, []);

  const handleLoginSuccess = (farmerProfile) => {
    setFarmer(farmerProfile);
    localStorage.setItem('farmer_taluk', farmerProfile.preferred_taluk || '');
    localStorage.setItem('farmer_hobli', farmerProfile.preferred_hobli || '');
    setIsAuthModalOpen(false);
    // Trigger navbar update by reloading page data
    window.dispatchEvent(new Event('farmerLoggedIn'));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('https://i.postimg.cc/BqrMYV2y/Chat-GPT-Image-Aug-10-2025-08-35-06-PM.png')" }}>
      <h1 className="text-3xl md:text-5xl font-bold bg-white/80 px-6 py-4 rounded-lg shadow-lg mb-2 mt-8 text-green-900">
        {t("welcome to AI Solutions for Farmers")}
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold bg-white/80 px-6 py-3 rounded-lg shadow-lg mb-8 text-green-800">
        RaithaMarga
      </h2>
      
      {!farmer && (
        <button
          className="bg-green-600 text-white px-4 py-2 rounded mb-6 hover:bg-green-700"
          onClick={() => setIsAuthModalOpen(true)}
        >
          🔓 Login / Register
        </button>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
        {features.map((feature) => (
          <Link
            key={feature.id}
            to={feature.route}
            className={`flex flex-col items-center justify-center p-8 rounded-lg shadow-lg hover:scale-105 transition-transform text-green-900 ${feature.color}`}
          >
            <span className="text-6xl mb-4">{feature.icon}</span>
            <span className="text-xl font-semibold">{t(feature.id)}</span>
          </Link>
        ))}
      </div>

      <FarmerAuth
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Fixed Demo Video Button at Corner */}
      <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 100 }}>
        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded-full shadow-lg font-bold flex items-center gap-2 hover:bg-yellow-600"
          onClick={() => alert(currentLang === "kn" ? "ಡೆಮೊ ವೀಡಿಯೋ ಬೇಗ ಬರುತ್ತದೆ!" : "Demo Video Coming Soon!")}
          title={currentLang === "kn" ? "ಡೆಮೊ ವೀಡಿಯೋ" : "Demo Video"}
        >
          <span role="img" aria-label="video">🎬</span>
          {currentLang === "kn" ? "ಡೆಮೊ ವೀಡಿಯೋ" : "Demo Video"}
        </button>
      </div>
    </div>
  );
};

export default Home;
