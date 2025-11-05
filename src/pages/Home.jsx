import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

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
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('https://i.postimg.cc/BqrMYV2y/Chat-GPT-Image-Aug-10-2025-08-35-06-PM.png')" }}>
      <h1 className="text-3xl md:text-5xl font-bold bg-white/80 px-6 py-4 rounded-lg shadow-lg mb-8 mt-8 text-green-900">
        {t("welcome to AI Solutions for Farmers")}

      </h1>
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
    </div>
  );
};

export default Home;
