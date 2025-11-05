import React, { useState } from "react";
import { useTranslation } from "react-i18next";

// Market Options
const markets = [
  { value: "Bangalore", label: { en: "Bangalore", kn: "ಬೆಂಗಳೂರು" } },
  { value: "Kolar", label: { en: "Kolar", kn: "ಕೊಲಾರ್" } },
  { value: "Chikkaballapura", label: { en: "Chikkaballapura", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ" } }
];

// Crop options for dropdown
const cropOptions = [
  { value: "Rice", label: { en: "Rice", kn: "ಅಕ್ಕಿ" } },
  { value: "Tomato", label: { en: "Tomato", kn: "ಟೊಮೇಟೊ" } },
  { value: "Potato", label: { en: "Potato", kn: "ಅಲೂಗಡ್ಡೆ" } },
  { value: "Maize", label: { en: "Maize", kn: "ಮಕ್ಕಾ" } },
  { value: "Sunflower", label: { en: "Sunflower", kn: "ಸೂರ್ಯಕಾಂತಿ" } }
];

// Demo marketwise price predictions for 7 days per crop
const marketPricePredictions = {
  Rice: [
    { date: "2025-11-06", prices: { Bangalore: 2100, Kolar: 2150, Chikkaballapura: 2080 } },
    { date: "2025-11-07", prices: { Bangalore: 2120, Kolar: 2180, Chikkaballapura: 2100 } },
    { date: "2025-11-08", prices: { Bangalore: 2150, Kolar: 2190, Chikkaballapura: 2125 } },
    { date: "2025-11-09", prices: { Bangalore: 2140, Kolar: 2170, Chikkaballapura: 2110 } },
    { date: "2025-11-10", prices: { Bangalore: 2130, Kolar: 2160, Chikkaballapura: 2100 } },
    { date: "2025-11-11", prices: { Bangalore: 2160, Kolar: 2195, Chikkaballapura: 2140 } },
    { date: "2025-11-12", prices: { Bangalore: 2170, Kolar: 2200, Chikkaballapura: 2150 } }
  ],
  Tomato: [
    { date: "2025-11-06", prices: { Bangalore: 1650, Kolar: 1700, Chikkaballapura: 1550 } },
    { date: "2025-11-07", prices: { Bangalore: 1670, Kolar: 1720, Chikkaballapura: 1570 } },
    { date: "2025-11-08", prices: { Bangalore: 1690, Kolar: 1740, Chikkaballapura: 1590 } },
    { date: "2025-11-09", prices: { Bangalore: 1710, Kolar: 1760, Chikkaballapura: 1610 } },
    { date: "2025-11-10", prices: { Bangalore: 1700, Kolar: 1750, Chikkaballapura: 1600 } },
    { date: "2025-11-11", prices: { Bangalore: 1720, Kolar: 1770, Chikkaballapura: 1620 } },
    { date: "2025-11-12", prices: { Bangalore: 1730, Kolar: 1780, Chikkaballapura: 1630 } }
  ],
  Potato: [
    { date: "2025-11-06", prices: { Bangalore: 1100, Kolar: 1080, Chikkaballapura: 1150 } },
    { date: "2025-11-07", prices: { Bangalore: 1110, Kolar: 1090, Chikkaballapura: 1160 } },
    { date: "2025-11-08", prices: { Bangalore: 1150, Kolar: 1140, Chikkaballapura: 1175 } },
    { date: "2025-11-09", prices: { Bangalore: 1140, Kolar: 1130, Chikkaballapura: 1170 } },
    { date: "2025-11-10", prices: { Bangalore: 1130, Kolar: 1120, Chikkaballapura: 1155 } },
    { date: "2025-11-11", prices: { Bangalore: 1170, Kolar: 1160, Chikkaballapura: 1190 } },
    { date: "2025-11-12", prices: { Bangalore: 1190, Kolar: 1175, Chikkaballapura: 1215 } }
  ],
  Maize: [
    { date: "2025-11-06", prices: { Bangalore: 1800, Kolar: 1830, Chikkaballapura: 1790 } },
    { date: "2025-11-07", prices: { Bangalore: 1820, Kolar: 1850, Chikkaballapura: 1810 } },
    { date: "2025-11-08", prices: { Bangalore: 1850, Kolar: 1880, Chikkaballapura: 1840 } },
    { date: "2025-11-09", prices: { Bangalore: 1830, Kolar: 1860, Chikkaballapura: 1825 } },
    { date: "2025-11-10", prices: { Bangalore: 1815, Kolar: 1840, Chikkaballapura: 1800 } },
    { date: "2025-11-11", prices: { Bangalore: 1865, Kolar: 1890, Chikkaballapura: 1850 } },
    { date: "2025-11-12", prices: { Bangalore: 1880, Kolar: 1900, Chikkaballapura: 1865 } }
  ],
  Sunflower: [
    { date: "2025-11-06", prices: { Bangalore: 3400, Kolar: 3450, Chikkaballapura: 3350 } },
    { date: "2025-11-07", prices: { Bangalore: 3420, Kolar: 3470, Chikkaballapura: 3370 } },
    { date: "2025-11-08", prices: { Bangalore: 3450, Kolar: 3500, Chikkaballapura: 3400 } },
    { date: "2025-11-09", prices: { Bangalore: 3480, Kolar: 3530, Chikkaballapura: 3430 } },
    { date: "2025-11-10", prices: { Bangalore: 3490, Kolar: 3540, Chikkaballapura: 3450 } },
    { date: "2025-11-11", prices: { Bangalore: 3510, Kolar: 3560, Chikkaballapura: 3470 } },
    { date: "2025-11-12", prices: { Bangalore: 3530, Kolar: 3570, Chikkaballapura: 3490 } }
  ]
};

const MarketPrice = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [selectedCrop, setSelectedCrop] = useState("");
  const [priceForecast, setPriceForecast] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCrop) {
      setPriceForecast(marketPricePredictions[selectedCrop]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 bg-green-50">
      <h1 className="text-3xl font-bold mb-8 text-green-900">
        {currentLang === "kn" ? "ಮಾರ್ಕೆಟ್ ಬೆಲೆ ಭವಿಷ್ಯ" : t("Market Price Prediction")}
      </h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md flex flex-col gap-4">
        <label className="font-semibold">{currentLang === "kn" ? "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ" : "Select Crop"}</label>
        <select value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)} required>
          <option value="">{currentLang === "kn" ? "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ" : "Choose crop"}</option>
          {cropOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label[currentLang]}</option>
          ))}
        </select>
        <button type="submit" className="bg-green-700 text-white py-2 rounded font-bold hover:bg-green-800">
          {currentLang === "kn" ? "ಪೂರ್ವಾನುಮಾನ ಪಡೆಯಿರಿ" : "Get Forecast"}
        </button>
      </form>

      {priceForecast && (
        <div className="mt-8 max-w-md w-full bg-white p-6 rounded shadow-md overflow-auto">
          <h2 className="text-2xl font-semibold mb-4">
            {currentLang === "kn" ? "ಮುಂದಿನ 7 ದಿನಗಳ ಮಾರ್ಕೆಟ್ ಭಾವ" : "Next 7 Days Marketwise Price"}
          </h2>
          <table className="w-full border text-center">
            <thead>
              <tr className="bg-green-100">
                <th>{currentLang === "kn" ? "ದಿನಾಂಕ" : "Date"}</th>
                {markets.map(mkt => (
                  <th key={mkt.value}>{mkt.label[currentLang]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {priceForecast.map(day => (
                <tr key={day.date}>
                  <td>{day.date}</td>
                  {markets.map(mkt => (
                    <td key={mkt.value}>{day.prices[mkt.value]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Help Desk Section */}
      <div className="w-full flex flex-col items-center my-8">
        <div className="max-w-lg bg-green-50 rounded-lg p-4 shadow text-center">
          <h4 className="font-bold text-green-700 mb-2">
            {currentLang === "kn" ? "ಸಹಾಯ ಬೇಕೇ?" : "Need Help?"}
          </h4>
          <div className="mb-2">
            {currentLang === "kn"
              ? "ನೀವು ಭವಿಷ್ಯವಾಣಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲಾಗದಿದ್ದರೆ ಅಥವಾ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಲು ಬಯಸಿದರೆ, ಕೆಳಗಿನ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗೆ ಕರೆಮಾಡಿ:"
              : "If you do not understand the price forecast or want to talk to an expert, call our help desk below:"}
          </div>
          <div className="font-bold text-green-900 text-lg">
            <span className="mr-2">📞</span>
            <span>1800-123-4567</span>
          </div>
          <div className="mt-2">
            {currentLang === "kn"
              ? "ನೀವು ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೈತರ ಸಂಪರ್ಕ ಕೇಂದ್ರದಲ್ಲಿಯೂ ಸೂಚನೆ ಪಡೆಯಬಹುದು."
              : "You can also ask for advice at your local Raitha Samparka Kendra."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPrice;
