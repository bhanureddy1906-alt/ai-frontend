import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const cityVillageData = [
  {
    city: { en: "Bangalore Urban", kn: "ಬೆಂಗಳೂರು ನಗರ" },
    villages: [
      { en: "Bangalore North", kn: "ಬೆಂಗಳೂರು ಉತ್ತರ" },
      { en: "Bangalore South", kn: "ಬೆಂಗಳೂರು ದಕ್ಷಿಣ" },
      { en: "Bangalore East", kn: "ಬೆಂಗಳೂರು ಪೂರ್ವ" },
      { en: "Yelahanka", kn: "ಯೆಲಹಂಕ" },
      { en: "Anekal", kn: "ಅನೇಕಲ್" }
    ]
  },
  {
    city: { en: "Bangalore Rural", kn: "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ" },
    villages: [
      { en: "Devanahalli", kn: "ದೇವನಹಳ್ಳಿ" },
      { en: "Doddaballapura", kn: "ದೊಡ್ಡಬಳ್ಳಾಪುರ" },
      { en: "Hosakote", kn: "ಹೊಸಕೋಟೆ" },
      { en: "Nelamangala", kn: "ನೆಲಮಂಗಲ" }
    ]
  },
  {
    city: { en: "Kolar", kn: "ಕೊಲಾರ್" },
    villages: [
      { en: "Kolar", kn: "ಕೊಲಾರ್" },
      { en: "Bangarapet", kn: "ಬಂಗಾರಪೇಟೆ" },
      { en: "Malur", kn: "ಮಾಲೂರು" },
      { en: "Mulbagal", kn: "ಮೂಲಬಾಗಿಲು" },
      { en: "Srinivaspur", kn: "ಶ್ರಿನಿವಾಸಪುರ" }
    ]
  },
  {
    city: { en: "Chikkaballapura", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ" },
    villages: [
      { en: "Chikkaballapura", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ" },
      { en: "Sidlaghatta", kn: "ಶಿಡ್ಲಘಟ್ಟ" },
      { en: "Chintamani", kn: "ಚಿಂತಾಮಣಿ" },
      { en: "Gudibanda", kn: "ಗುಡಿಬಂಡ" },
      { en: "Bagepalli", kn: "ಬಾಗೆಪಳ್ಳಿ" },
      { en: "Gauribidanur", kn: "ಗೌರಿಬಿದನೂರು" }
    ]
  }
];

const demoWeather = [
  { date: "2025-11-06", forecast: "Rain", temp: 23 },
  { date: "2025-11-07", forecast: "Cloudy", temp: 25 },
  { date: "2025-11-08", forecast: "Sunny", temp: 28 },
  { date: "2025-11-09", forecast: "Thunderstorm", temp: 22 }
];

const Weather = () => {
  const { t, i18n } = useTranslation();
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedVillage, setSelectedVillage] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const currentLang = i18n.language;

  // Find selected city object (not string)
  const cityObj = cityVillageData.find(c => c.city.en === selectedCity);
  const villages = cityObj ? cityObj.villages : [];

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    setSelectedVillage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setWeatherData(demoWeather);
  };

  // Display the readable city name in header
  const getCityDisplay = (cityEn) => {
    const obj = cityVillageData.find(c => c.city.en === cityEn);
    return obj ? obj.city[currentLang] : cityEn;
  };

  const getVillageDisplay = (villageEn) => {
    const vObj = villages.find(v => v.en === villageEn);
    return vObj ? vObj[currentLang] : villageEn;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')" }}>
      <form onSubmit={handleSubmit} className="bg-white/90 p-8 rounded-xl shadow-lg flex flex-col gap-4 max-w-lg w-full mt-12">
        <h2 className="text-2xl font-bold mb-2 text-green-900">{t("weather")}</h2>
        <label className="font-semibold">{t("Select your city")}</label>
        <select className="p-2 border rounded" value={selectedCity} onChange={handleCityChange} required>
          <option value="" disabled>{t("Choose city")}</option>
          {cityVillageData.map(c => (
            <option key={c.city.en} value={c.city.en}>
              {c.city[currentLang]}
            </option>
          ))}
        </select>
        {selectedCity && (
          <>
            <label className="font-semibold">{t("Select your village/taluk")}</label>
            <select className="p-2 border rounded" value={selectedVillage} onChange={e => setSelectedVillage(e.target.value)} required>
              <option value="" disabled>{t("Choose village/taluk")}</option>
              {villages.map(v => (
                <option key={v.en} value={v.en}>
                  {v[currentLang]}
                </option>
              ))}
            </select>
          </>
        )}
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-bold" disabled={!selectedVillage}>
          {t("Show forecast")}
        </button>
      </form>
      {weatherData && (
        <div className="mt-10 w-full flex flex-col items-center">
          <h3 className="text-xl font-bold mb-4 bg-white/70 px-4 py-2 rounded text-green-800">
            {getVillageDisplay(selectedVillage)}, {getCityDisplay(selectedCity)} - {t("Next 4 days forecast")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {weatherData.map((day) => (
              <div key={day.date} className="bg-blue-100 rounded-lg p-6 shadow-md text-center">
                <div className="text-3xl mb-2">
                  {day.forecast === "Rain" && "🌧️"}
                  {day.forecast === "Cloudy" && "☁️"}
                  {day.forecast === "Sunny" && "☀️"}
                  {day.forecast === "Thunderstorm" && "⛈️"}
                </div>
                <div className="font-bold">{day.date}</div>
                <div>{t(day.forecast)}</div>
                <div>{day.temp}°C</div>
              </div>
            ))}
          </div>
        </div>
      )}
{/* Additional Weather Insights Section */}
<div className="mt-12 max-w-4xl w-full bg-white/90 rounded-lg shadow-lg p-6 text-green-900">
  <h3 className="text-2xl font-bold mb-4">{t("Rainfall Statistics")}</h3>
  <ul className="list-disc list-inside">
    <li>{t("July: 350mm")}</li>
    <li>{t("August: 400mm")}</li>
    <li>{t("September: 275mm")}</li>
  </ul>

  <h3 className="text-2xl font-bold my-4">{t("Weather Safety Tips")}</h3>
  <ul className="list-disc list-inside">
    <li>{t("Avoid spraying pesticides before rain.")}</li>
    <li>{t("Water your crops early morning or late evening.")}</li>
    <li>{t("Be cautious of floods near river banks.")}</li>
  </ul>

  <h3 className="text-2xl font-bold my-4">{t("Regional Climate Risks")}</h3>
  <p>{t("Recent drought warnings for northeastern taluks.")}</p>
  <p>{t("High chance of hailstorms in southern villages.")}</p>
</div>

      {/* --- Help Desk Section --- */}
      <div className="w-full flex flex-col items-center my-8">
        <div className="max-w-lg bg-green-50 rounded-lg p-4 shadow text-center">
          <h4 className="font-bold text-green-700 mb-2">{t("Need Help?")}</h4>
          <div className="mb-2">{t("If you do not understand the prediction or want to talk to an expert, call our help desk below:")}</div>
          <div className="font-bold text-green-900 text-lg">
            <span className="mr-2">📞</span>
            <span>1800-123-4567</span>
          </div>
          <div className="mt-2">{t("You can also ask for advice at your local Raitha Samparka Kendra.")}</div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
