import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  kn: {
  translation: {
    home: "ಮುಖಪುಟ",
    weather: "ಹವಾಮಾನ ಭವಿಷ್ಯವಾಣಿ",
    cropSuggestion: "ಬೆಳೆ ಸಲಹೆ",
    marketPrice: "ಮಾರ್ಕೆಟ್ ಬೆಲೆ",
    "welcome to AI Solutions for Farmers": "ಕೃಷಿಕರಿಗಾಗಿ AI ಪರಿಹಾರಗಳಿಗೆ ಸ್ವಾಗತ"
,

    "Select your city": "ನಿಮ್ಮ ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "Choose city": "ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "Select your village/taluk": "ನಿಮ್ಮ ಗ್ರಾಮ/ತಾಲೂಕನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "Choose village/taluk": "ಗ್ರಾಮ ಅಥವಾ ತಾಲೂಕನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "Show forecast": "ಹವಾಮಾನ ವರದಿ ತೋರಿಸಿ",
    "Next 4 days forecast": "ಮುಂದಿನ 4 ದಿನಗಳ ಹವಾಮಾನ ವರದಿ",

    "Rain": "ಮಳೆ",
    "Cloudy": "ಮೋಡ ಕವರಿ",
    "Sunny": "ಬೆಳ್ಳಿಗೆ",
    "Thunderstorm": "ಕಿರಿಕಿರಿಯ ಹೊಡೆತ",

    "Need Help?": "ಸಹಾಯ ಬೇಕೇ?",
    "If you do not understand the prediction or want to talk to an expert, call our help desk below:":
      "ನೀವು ಭವಿಷ್ಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಆಗದೆ ಇದ್ದರೆ ಅಥವಾ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಲು ಬಯಸಿದರೆ, ಕೆಳಗಿನ ಸಹಾಯ ಡೆಸ್ಕ್ ಸಂಖ್ಯೆಗೆ ಕರೆಮಾಡಿ:",
    "You can also ask for advice at your local Raitha Samparka Kendra.":
      "ನೀವು ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದಲ್ಲಿಯೂ ಸಲಹೆ ಪಡೆಯಬಹುದು.",

    "Rainfall Statistics": "ಮಳೆಯ ಪ್ರಮಾಣದ ವಿವರಗಳು",
    "July: 350mm": "ಜುಲೈ: 350ಮಿ.ಮೀ",
    "August: 400mm": "ಆಗಸ್ಟ್: 400ಮಿ.ಮೀ",
    "September: 275mm": "ಸೆಪ್ಟೆಂಬರ್: 275ಮಿ.ಮೀ",

    "Weather Safety Tips": "ಹವಾಮಾನ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
    "Avoid spraying pesticides before rain.": "ಮಳೆಯ ಮೊದಲು ರಾಸಾಯನಿಕ ಹೋಳಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ.",
    "Water your crops early morning or late evening.": "ಬೆಳೆಗಳಿಗೆ ಬೇಗ ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರಾವರಿ ಮಾಡಿ.",
    "Be cautious of floods near river banks.": "ನದೀರಡಿಗಳ ಬಳಿ ಪ್ರವಾಹದ ಅಪಾಯದಿಂದ ಎಚ್ಚರಿಕೆ ವಹಿಸಿ.",

    "Regional Climate Risks": "ಪ್ರಾದೇಶಿಕ ಹವಾಮಾನ ಅಪಾಯಗಳು",
    "Recent drought warnings for northeastern taluks.": "ಉತ್ತರ ಪೂರ್ವ ತಾಲ್ಲೂಕುಗಳಿಗೆ ಇತ್ತೀಚಿನ ಬರದ ಎಚ್ಚರಿಕೆ.",
    "High chance of hailstorms in southern villages.": "ದಕ್ಷಿಣ ಗ್ರಾಮಗಳಲ್ಲಿ ಹಿಮಕಣಗಳ ಸಂಭವ ಹೆಚ್ಚಿದೆ."
    
  }
}
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;
