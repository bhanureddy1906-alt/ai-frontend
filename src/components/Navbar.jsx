import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getFarmer, logoutFarmer } from "../services/api";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [farmer, setFarmer] = useState(null);
  const [showLogoutMenu, setShowLogoutMenu] = useState(false);

  useEffect(() => {
    // Check if user is logged in on component mount
    const loggedInFarmer = getFarmer();
    setFarmer(loggedInFarmer);

    // Listen for login event
    const handleLoginEvent = () => {
      const updatedFarmer = getFarmer();
      setFarmer(updatedFarmer);
    };

    window.addEventListener('farmerLoggedIn', handleLoginEvent);
    return () => window.removeEventListener('farmerLoggedIn', handleLoginEvent);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const handleLogout = () => {
    logoutFarmer();
    setFarmer(null);
    setShowLogoutMenu(false);
    window.dispatchEvent(new Event('farmerLoggedOut'));
  };

  return (
    <nav className="bg-green-700 p-4 flex justify-between items-center text-white shadow-lg">
      {/* Left Side - Logo / Home */}
      <div className="flex items-center space-x-4">
        <Link
          to="/"
          className="text-xl font-bold hover:text-yellow-300 transition-colors"
        >
          {t("home")}
        </Link>
        <Link to="/weather" className="hover:text-yellow-300">
          {t("weather")}
        </Link>
        <Link to="/crop" className="hover:text-yellow-300">
          {t("cropSuggestion")}
        </Link>
        <Link to="/market" className="hover:text-yellow-300">
          {t("marketPrice")}
        </Link>
      </div>

      {/* Right Side - User Profile or Language Buttons */}
      <div className="flex items-center space-x-4">
        {farmer ? (
          <div className="relative">
            <button
              onClick={() => setShowLogoutMenu(!showLogoutMenu)}
              className="flex items-center space-x-2 bg-green-600 px-4 py-2 rounded-lg hover:bg-green-800 transition-colors"
            >
              <span className="text-lg">👤</span>
              <div className="text-left">
                <p className="text-sm font-semibold">{farmer.name || farmer.phone_number}</p>
                <p className="text-xs text-green-200">{farmer.phone_number}</p>
              </div>
            </button>

            {showLogoutMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg z-50">
                <div className="p-4 border-b">
                  <p className="font-semibold">{farmer.name || "Farmer"}</p>
                  <p className="text-sm text-gray-600">{farmer.phone_number}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {i18n.language === "kn" ? "ಭಾಷೆ: ಕನ್ನಡ" : "Language: English"}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 font-semibold transition-colors"
                >
                  {i18n.language === "kn" ? "ಲಾಗ್ ಔಟ್" : "Logout"}
                </button>
              </div>
            )}
          </div>
        ) : null}

        <div className="space-x-2">
          <button
            onClick={() => changeLanguage("en")}
            className={`px-2 py-1 rounded ${
              i18n.language === "en"
                ? "bg-yellow-300 text-green-700 font-bold"
                : "bg-white text-green-700"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => changeLanguage("kn")}
            className={`px-2 py-1 rounded ${
              i18n.language === "kn"
                ? "bg-yellow-300 text-green-700 font-bold"
                : "bg-white text-green-700"
            }`}
          >
            KN
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
