import React, { useState } from "react";
import { useTranslation } from "react-i18next";

// All seasons with best-practice Kannada labels
const seasonOptions = [
  { value: "Kharif", label: { en: "Kharif", kn: "ಮುಂಗಾರು ಬೆಳೆ ಋತು" } },
  { value: "Summer", label: { en: "Summer", kn: "ಬೇಸಿಗ" } },
  { value: "Winter", label: { en: "Winter", kn: "ಚಳಿಗಾಲ" } },
  { value: "Spring", label: { en: "Spring", kn: "ವಸಂತ" } }
];

const soilOptions = [
  { value: "Clay", label: { en: "Clay", kn: "ಜೇಡಿಮಣ್ಣು" } },
  { value: "Loamy", label: { en: "Loamy", kn: "ಕಲಸುಮಣ್ಣು / ಕಡುಮಣ್ಣು" } },
  { value: "Sandy", label: { en: "Sandy", kn: "ಮರಳು" } },
  { value: "Red", label: { en: "Red", kn: "ಕೆಂಪು" } },
  { value: "Black", label: { en: "Black", kn: "ಕಪ್ಪು" } }
];

// Crops and translations
const cropData = [
  { crop: { en: "Rice", kn: "ಅಕ್ಕಿ" }, season: { en: "Kharif", kn: "ಮುಂಗಾರು ಬೆಳೆ ಋತು" }, soil: { en: "Clay", kn: "ಜೇಡಿಮಣ್ಣು" } },
  { crop: { en: "Tomato", kn: "ಟೊಮೇಟೊ" }, season: { en: "Summer", kn: "ಬೇಸಿಗ" }, soil: { en: "Red", kn: "ಕೆಂಪು" } },
  { crop: { en: "Potato", kn: "ಅಲೂಗಡ್ಡೆ" }, season: { en: "Winter", kn: "ಹೀಗಲು" }, soil: { en: "Loamy", kn: "ಕಲಸುಮಣ್ಣು / ಕಡುಮಣ್ಣು" } },
  { crop: { en: "Marigold", kn: "ಗಂತೆ" }, season: { en: "Spring", kn: "ವಸಂತ" }, soil: { en: "Red", kn: "ಕೆಂಪು" } },
  { crop: { en: "Rose", kn: "ಗುಲಾಬಿ" }, season: { en: "Spring", kn: "ವಸಂತ" }, soil: { en: "Black", kn: "ಕಪ್ಪು" } },
  { crop: { en: "Jasmine", kn: "ಮಲ್ಲಿಗೆ" }, season: { en: "Summer", kn: "ಬೇಸಿಗ" }, soil: { en: "Black", kn: "ಕಪ್ಪು" } },
  { crop: { en: "Wheat", kn: "ಗೋಧಿ" }, season: { en: "Rabi", kn: "ಚಳಿಗಾಲ" }, soil: { en: "Loamy", kn: "ಕಲಸುಮಣ್ಣು / ಕಡುಮಣ್ಣು" } },
  { crop: { en: "Groundnut", kn: "ಶೇಂಗಾ" }, season: { en: "Summer", kn: "ಬೇಸಿಗ" }, soil: { en: "Sandy", kn: "ಮರಳು" } },
  { crop: { en: "Maize", kn: "ಮಕ್ಕಾ" }, season: { en: "Kharif", kn: "ಮುಂಗಾರು ಬೆಳೆ ಋತು" }, soil: { en: "Loamy", kn: "ಕಲಸುಮಣ್ಣು / ಕಡುಮಣ್ಣು" } },
  { crop: { en: "Sugarcane", kn: "ಕಬ್ಬು" }, season: { en: "Summer", kn: "ಬೇಸಿಗ" }, soil: { en: "Black", kn: "ಕಪ್ಪು" } },
  { crop: { en: "Sunflower", kn: "ಸೂರ್ಯಕಾಂತಿ" }, season: { en: "Rabi", kn: "ಚಳಿಗಾಲ" }, soil: { en: "Red", kn: "ಕೆಂಪು" } }
];

const CropSuggestion = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [selectedSeason, setSelectedSeason] = useState("");
  const [selectedSoil, setSelectedSoil] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const filtered = cropData.filter(c =>
      (!selectedSeason || c.season.en === selectedSeason) &&
      (!selectedSoil || c.soil.en === selectedSoil)
    );
    setSuggestions(filtered);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 bg-green-50">
      <h1 className="text-3xl font-bold mb-8 text-green-900">{currentLang === "kn" ? "ಬೆಳೆ ಸಲಹೆ" : t("Crop Suggestion")}</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md flex flex-col gap-4">
        <label className="font-semibold">{currentLang === "kn" ? "ಋತು ಆಯ್ಕೆಮಾಡಿ" : "Select Season"}</label>
        <select value={selectedSeason} onChange={e => setSelectedSeason(e.target.value)} required>
          <option value="">{currentLang === "kn" ? "ಋತು ಆಯ್ಕೆಮಾಡಿ" : "Choose season"}</option>
          {seasonOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label[currentLang]}</option>
          ))}
        </select>

        <label className="font-semibold">{currentLang === "kn" ? "ಮಣ್ಣಿನ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ" : "Select Soil Type"}</label>
        <select value={selectedSoil} onChange={e => setSelectedSoil(e.target.value)} required>
          <option value="">{currentLang === "kn" ? "ಮಣ್ಣಿನ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ" : "Choose soil type"}</option>
          {soilOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label[currentLang]}</option>
          ))}
        </select>

        <button type="submit" className="bg-green-700 text-white py-2 rounded font-bold hover:bg-green-800">
          {currentLang === "kn" ? "ಪರಿಣಾಮ ಪಡೆಯಿರಿ" : "Get Suggestions"}
        </button>
      </form>

      {suggestions.length > 0 && (
        <div className="mt-8 max-w-md w-full bg-white p-6 rounded shadow-md">
          <h2 className="text-2xl font-semibold mb-4">{currentLang === "kn" ? "ನಿರ್ದೇಶಿತ ಬೆಳೆಗಳು" : "Suggested Crops"}</h2>
          <ul className="list-disc list-inside">
            {suggestions.map((c) => (
              <li key={c.crop.en}>
                <strong>{c.crop[currentLang]}</strong> - {c.season[currentLang]} - {c.soil[currentLang]}
              </li>
            ))}
          </ul>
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
              ? "ನೀವು ಬೆಳೆ ಸಲಹೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಆಗದೆ ಇದ್ದರೆ ಅಥವಾ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಲು ಬಯಸಿದರೆ, ಕೆಳಗಿನ ಸಹಾಯ ಡೆಸ್ಕ್ ಸಂಖ್ಯೆಗೆ ಕರೆಮಾಡಿ:"
              : "If you do not understand the crop suggestion or want to talk to an expert, call our help desk below:"}
          </div>
          <div className="font-bold text-green-900 text-lg">
            <span className="mr-2">📞</span>
            <span>1800-123-4567</span>
          </div>
          <div className="mt-2">
            {currentLang === "kn"
              ? "ನೀವು ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದಲ್ಲಿಯೂ ಸಲಹೆ ಪಡೆಯಬಹುದು."
              : "You can also ask for advice at your local Raitha Samparka Kendra."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropSuggestion;
