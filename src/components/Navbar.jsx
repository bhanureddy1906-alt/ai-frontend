import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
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

      {/* Right Side - Language Buttons */}
      <div className="space-x-2">
        <button
          onClick={() => changeLanguage("en")}
          className="bg-white text-green-700 px-2 py-1 rounded"
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage("kn")}
          className="bg-white text-green-700 px-2 py-1 rounded"
        >
          KN
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
