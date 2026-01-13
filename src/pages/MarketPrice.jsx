import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import MARKET_TRANSLATIONS from "../utils/marketTranslations";

const API_BASE = (process.env.REACT_APP_API_URL || process.env.REACT_APP_BACKEND_URL || "https://crop-backend-cwgk.onrender.com").trim();
const MARKET_API_BASE_RAW = (process.env.REACT_APP_MARKET_API_URL || process.env.REACT_APP_API_URL || "https://crop-backend-cwgk.onrender.com").trim();

function buildMarketBase() {
  const candidate = MARKET_API_BASE_RAW || API_BASE || (typeof window !== 'undefined' && window.location ? window.location.origin : "");
  if (!candidate) return "";
  let base = candidate.replace(/\s+$/g, "").replace(/\/+$/g, "");
  if (!base.includes("/api/market")) base = `${base}/api/market`;
  return base;
}

const TRAINED_CROPS_MAPPING = {
  "Bangalore": {
    "Bangalore": [
      "Alasande Gram", "Alsandikai", "Apple", "Badami", "Banana", "Banana - Green",
      "Bangalore-Samall", "Beans", "Beetroot", "Bengal Gram Dal", "Bhindi", "Bitter Gourd",
      "Black", "Black Gram Dal", "Borehannu", "Bottle Gourd", "Brinjal", "Bunch Beans",
      "Byadgi", "Cabbage", "Capsicum", "Carrot", "Cauliflower", "Chapparada Avarekai",
      "Chennangi Dal", "Chips", "Copra", "Coriander Seed", "Cucumbar", "Dappa", "Drumstick",
      "Dry", "Dry Grapes", "Elakki Bale", "Fine", "Garlic", "Grade-I", "Grapes",
      "Green Chilly", "Green Ginger", "Green Gram Dal", "Green Peas", "Ground Nut Seed",
      "Guntur", "Hybrid", "Hybrid/Local", "Karbhuja", "Keshar", "Knool Khol", "Lime",
      "Local", "Malgoa", "Mankattu", "Medium", "Methiseeds", "Moath Dal", "Mousambi",
      "Mudde", "Nauti Bale", "Neelam", "Nendra Bale", "Onion", "Orange", "Other",
      "Pachha Bale", "Paddy", "Papaya", "Peas Wet", "Pine Apple", "Pomogranate", "Potato",
      "Puna", "Raddish", "Rasa Bale", "Raspuri", "Round", "Sapota", "Seemebadanekai",
      "Seethaphal", "Snakeguard", "Soyabeen", "Suvarnagadde", "Sweet Potato", "Sweet Pumpkin",
      "Tamarind Fruit", "Thogarikai", "Thondekai", "Tomato", "Totapuri", "Turmeric",
      "Turmeric Stick", "Water Melon", "White", "White Pumpkin"
    ],
    "Channapatana": [
      "Badami", "Beans", "Bhindi", "Brinjal", "Cucumbar", "Elakki Bale",
      "Grade-I", "Green Chilly", "Jack Fruit", "Knool Khol", "Local", "Other",
      "Pachha Bale", "Papaya", "Raddish", "Thogarikai", "Tomato"
    ],
    "Doddaballa Pur": [
      "Banana", "Banana - Green", "Beans", "Beetroot", "Bhindi", "Bitter Gourd",
      "Brinjal", "Broken Rice", "Cabbage", "Capsicum", "Cauliflower", "Chapparada Avarekai",
      "Cucumbar", "Grade-I", "Green Chilly", "Green Ginger", "Knool Khol",
      "Leafy Vegetable", "Leafy Vegetables", "Local", "Onion", "Other", "Raddish",
      "Rice", "Tomato"
    ],
    "Hoskote": [
      "Beetroot", "Broken Rice", "Carrot", "Local", "Other", "Pomogranate", "Rice"
    ],
    "Kanakapura": [
      "Coconut", "Cucumbar", "Elakki Bale", "Hybrid", "Imported", "Raddish", "Tomato"
    ],
    "Ramanagara": [
      "Alsandikai", "Ashgourd", "Badami", "Banana", "Banana - Green", "Beans",
      "Beetroot", "Bhindi", "Bitter Gourd", "Black", "Bottle Gourd", "Brinjal",
      "Bunch Beans", "Cabbage", "Capsicum", "Carrot", "Castor seed", "Cauliflower",
      "Chapparada Avarekai", "Chilly Capsicum", "Cucumbar", "Drumstick", "Fine",
      "Fine New", "Grade-I", "Green Chilly", "Green Ginger", "Honge Seed", "Knool Khol",
      "Medium", "Onion", "Other", "Papaya", "Peas Wet", "Potato", "Raddish", "Raspuri",
      "Round", "Seemebadanekai", "Snakeguard", "Suvarnagadde", "Sweet Pumpkin",
      "Thogarikai", "Thondekai", "Tomato", "Totapuri", "Unde", "Water Melon"
    ],
    "Ramanagara APMC": [
      "Beetroot", "Cabbage", "Capsicum", "Carrot", "Cucumbar", "Drumstick",
      "Green Ginger", "Thondekai"
    ]
  }
};

const TRAINED_CROPS_MAPPING_KANNADA = {
  "Bangalore": {
    "Bangalore": [
      "ಅಲಸಂದೆ ಕಾಳು", "ಅಲಸಂದೆಕಾಯಿ", "ಸೇಬು", "ಬಾದಾಮಿ", "ಬಾಳೆಹಣ್ಣು", "ಬಾಳೆಕಾಯಿ",
      "ಬೆಂಗಳೂರು-ಸಣ್ಣ", "ಹುರುಳಿಕಾಯಿ (Beans)", "ಬೀಟ್‌ರೂಟ್", "ಕಡಲೆ ಬೇಳೆ", "ಬೆಂಡೆಕಾಯಿ", "ಹಾಗಲಕಾಯಿ",
      "ಕಪ್ಪು", "ಉದ್ದಿನ ಬೇಳೆ", "ಬೋರೆಹಣ್ಣು", "ಸೋರೆಕಾಯಿ", "ಬದನೆಕಾಯಿ", "ಗೊಂಚಲು ಹುರುಳಿ",
      "ಬ್ಯಾಡಗಿ", "ಎಲೆಕೋಸು", "ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ", "ಗಜ್ಜರಿ (Carrot)", "ಹೂಕೋಸು", "ಚಪ್ಪರದ ಅವರೆಕಾಯಿ",
      "ಚೆನ್ನಂಗಿ ಬೇಳೆ", "ಚಿಪ್ಸ್", "ಕೊಬ್ಬರಿ", "ಕೊತ್ತಂಬರಿ ಬೀಜ", "ಸೌತೆಕಾಯಿ", "ದಪ್ಪ", "ನುಗ್ಗೆಕಾಯಿ",
      "ಒಣ", "ಒಣ ದ್ರಾಕ್ಷಿ", "ಏಲಕ್ಕಿ ಬಾಳೆ", "ಸಣ್ಣ (Fine)", "ಬೆಳ್ಳುಳ್ಳಿ", "ದರ್ಜೆ-೧", "ದ್ರಾಕ್ಷಿ",
      "ಹಸಿ ಮೆಣಸಿನಕಾಯಿ", "ಹಸಿ ಶುಂಠಿ", "ಹೆಸರು ಬೇಳೆ", "ಹಸಿ ಬಟಾಣಿ", "ನೆಲಗಡಲೆ ಬೀಜ",
      "ಗುಂಟೂರು", "ಹೈಬ್ರಿಡ್", "ಹೈಬ್ರಿಡ್/ಸ್ಥಳೀಯ", "ಕರ್ಬೂಜ", "ಕೇಸರ್", "ನವಿಲುಕೋಸು", "ನಿಂಬೆಹಣ್ಣು",
      "ಸ್ಥಳೀಯ", "ಮಲ್ಗೋವ", "ಮಂಕಟ್ಟು", "ಮಧ್ಯಮ", "ಮೆಂತ್ಯ ಕಾಳು", "ಮತ್ತಿಕಾಳು ಬೇಳೆ", "ಮೌಸಂಬಿ",
      "ಮುದ್ದೆ", "ನಾಟಿ ಬಾಳೆ", "ನೀಲಂ", "ನೇಂದ್ರ ಬಾಳೆ", "ಈರುಳ್ಳಿ", "ಕಿತ್ತಳೆ", "ಇತರೆ",
      "ಪಚ್ಚ ಬಾಳೆ", "ಭತ್ತ", "ಪಪ್ಪಾಯಿ", "ಹಸಿ ಬಟಾಣಿ", "ಅನಾನಸ್", "ದಾಳಿಂಬೆ", "ಆಲೂಗಡ್ಡೆ",
      "ಪುನಾ", "ಮೂಲಂಗಿ", "ರಸ ಬಾಳೆ", "ರಸಪುರಿ", "ಉರುಟು", "ಸಪೋಟ", "ಸೀಮೆಬದನೆಕಾಯಿ",
      "ಸೀತಾಫಲ", "ಪದವಲಕಾಯಿ", "ಸೋಯಾಬೀನ್", "ಸುವರ್ಣಗಡ್ಡೆ", "ಗೆಣಸು", "ಸಿಹಿ ಕುಂಬಳಕಾಯಿ",
      "ಹುಣಸೆ ಹಣ್ಣು", "ತೊಗರಿ ಕಾಯಿ", "ತೊಂಡೆಕಾಯಿ", "ಟೊಮೆಟೊ", "ತೋತಾಪುರಿ", "ಅರಿಶಿನ",
      "ಅರಿಶಿನ ಕೊಂಬು", "ಕಲ್ಲಂಗಡಿ", "ಬಿಳಿ", "ಬಿಳಿ ಕುಂಬಳಕಾಯಿ"
    ],
    "Channapatana": [
      "ಬಾದಾಮಿ", "ಹುರುಳಿಕಾಯಿ (Beans)", "ಬೆಂಡೆಕಾಯಿ", "ಬದನೆಕಾಯಿ", "ಸೌತೆಕಾಯಿ", "ಏಲಕ್ಕಿ ಬಾಳೆ",
      "ದರ್ಜೆ-೧", "ಹಸಿ ಮೆಣಸಿನಕಾಯಿ", "ಹಲಸಿನ ಹಣ್ಣು", "ನವಿಲುಕೋಸು", "ಸ್ಥಳೀಯ", "ಇತರೆ",
      "ಪಚ್ಚ ಬಾಳೆ", "ಪಪ್ಪಾಯಿ", "ಮೂಲಂಗಿ", "ತೊಗರಿ ಕಾಯಿ", "ಟೊಮೆಟೊ"
    ],
    "Doddaballa Pur": [
      "ಬಾಳೆಹಣ್ಣು", "ಬಾಳೆಕಾಯಿ", "ಹುರುಳಿಕಾಯಿ (Beans)", "ಬೀಟ್‌ರೂಟ್", "ಬೆಂಡೆಕಾಯಿ", "ಹಾಗಲಕಾಯಿ",
      "ಬದನೆಕಾಯಿ", "ನುಚ್ಚು ಅಕ್ಕಿ", "ಎಲೆಕೋಸು", "ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ", "ಹೂಕೋಸು", "ಚಪ್ಪರದ ಅವರೆಕಾಯಿ",
      "ಸೌತೆಕಾಯಿ", "ದರ್ಜೆ-೧", "ಹಸಿ ಮೆಣಸಿನಕಾಯಿ", "ಹಸಿ ಶುಂಠಿ", "ನವಿಲುಕೋಸು",
      "ಸೊಪ್ಪು", "ಸೊಪ್ಪುಗಳು", "ಸ್ಥಳೀಯ", "ಈರುಳ್ಳಿ", "ಇತರೆ", "ಮೂಲಂಗಿ",
      "ಅಕ್ಕಿ", "ಟೊಮೆಟೊ"
    ],
    "Hoskote": [
      "ಬೀಟ್‌ರೂಟ್", "ನುಚ್ಚು ಅಕ್ಕಿ", "ಗಜ್ಜರಿ (Carrot)", "ಸ್ಥಳೀಯ", "ಇತರೆ", "ದಾಳಿಂಬೆ", "ಅಕ್ಕಿ"
    ],
    "Kanakapura": [
      "ತೆಂಗಿನಕಾಯಿ", "ಸೌತೆಕಾಯಿ", "ಏಲಕ್ಕಿ ಬಾಳೆ", "ಹೈಬ್ರಿಡ್", "ಆಮದು ಮಾಡಿಕೊಂಡ", "ಮೂಲಂಗಿ", "ಟೊಮೆಟೊ"
    ],
    "Ramanagara": [
      "ಅಲಸಂದೆಕಾಯಿ", "ಬೂದು ಕುಂಬಳಕಾಯಿ", "ಬಾದಾಮಿ", "ಬಾಳೆಹಣ್ಣು", "ಬಾಳೆಕಾಯಿ", "ಹುರುಳಿಕಾಯಿ (Beans)",
      "ಬೀಟ್‌ರೂಟ್", "ಬೆಂಡೆಕಾಯಿ", "ಹಾಗಲಕಾಯಿ", "ಕಪ್ಪು", "ಸೋರೆಕಾಯಿ", "ಬದನೆಕಾಯಿ",
      "ಗೊಂಚಲು ಹುರುಳಿ", "ಎಲೆಕೋಸು", "ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ", "ಗಜ್ಜರಿ (Carrot)", "ಹರಳು ಬೀಜ", "ಹೂಕೋಸು",
      "ಚಪ್ಪರದ ಅವರೆಕಾಯಿ", "ಚಿಲ್ಲಿ ಕ್ಯಾಪ್ಸಿಕಂ", "ಸೌತೆಕಾಯಿ", "ನುಗ್ಗೆಕಾಯಿ", "ಸಣ್ಣ (Fine)",
      "ಸಣ್ಣ ಹೊಸತು", "ದರ್ಜೆ-೧", "ಹಸಿ ಮೆಣಸಿನಕಾಯಿ", "ಹಸಿ ಶುಂಠಿ", "ಹೊಂಗೆ ಬೀಜ", "ನವಿಲುಕೋಸು",
      "ಮಧ್ಯಮ", "ಈರುಳ್ಳಿ", "ಇತರೆ", "ಪಪ್ಪಾಯಿ", "ಹಸಿ ಬಟಾಣಿ", "ಆಲೂಗಡ್ಡೆ", "ಮೂಲಂಗಿ", "ರಸಪುರಿ",
      "ಉರುಟು", "ಸೀಮೆಬದನೆಕಾಯಿ", "ಪದವಲಕಾಯಿ", "ಸುವರ್ಣಗಡ್ಡೆ", "ಸಿಹಿ ಕುಂಬಳಕಾಯಿ",
      "ತೊಗರಿ ಕಾಯಿ", "ತೊಂಡೆಕಾಯಿ", "ಟೊಮೆಟೊ", "ತೋತಾಪುರಿ", "ಉಂಡೆ", "ಕಲ್ಲಂಗಡಿ"
    ],
    "Ramanagara APMC": [
      "ಬೀಟ್‌ರೂಟ್", "ಎಲೆಕೋಸು", "ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ", "ಗಜ್ಜರಿ (Carrot)", "ಸೌತೆಕಾಯಿ", "ನುಗ್ಗೆಕಾಯಿ",
      "ಹಸಿ ಶುಂಠಿ", "ತೊಂಡೆಕಾಯಿ"
    ]
  }
};

const FALLBACK_DISTRICTS = [
  {
    id: "Bangalore",
    label: { en: "Bangalore" },
    markets: [
      "Bangalore",
      "Channapatana",
      "Doddaballa Pur",
      "Hoskote",
      "Kanakapura",
      "Ramanagara",
      "Ramanagara APMC"
    ],
    crops: []
  }
];

const MarketPrice = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || "en";

  const [selectedDistrictIndex, setSelectedDistrictIndex] = useState(null);
  const [selectedMarketIndex, setSelectedMarketIndex] = useState(null);
  const [cropQuery, setCropQuery] = useState("");
  const [districtsData, setDistrictsData] = useState([]);
  const [priceData, setPriceData] = useState({});
  const [loadingCrop, setLoadingCrop] = useState(null);
  const [error, setError] = useState(null);

  const MARKET_BASE = buildMarketBase();
  const TIMEOUT_MS = 15000;
  const MAX_RETRIES = 3;
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const getCropsForMarket = (districtId, marketRaw) => {
    const useKannada = currentLang === 'kn';
    const mapping = useKannada ? TRAINED_CROPS_MAPPING_KANNADA : TRAINED_CROPS_MAPPING;
    const districtCrops = mapping[districtId];
    if (!districtCrops) return [];
    const marketKey = typeof marketRaw === 'string' ? marketRaw : (marketRaw.id || marketRaw.code || marketRaw.name || String(marketRaw));
    return districtCrops[marketKey] || [];
  };

  const getBackendCropKey = (districtId, marketRaw, displayedCrop) => {
    if (!displayedCrop) return displayedCrop;
    if (currentLang !== 'kn') return displayedCrop;
    const engMapping = TRAINED_CROPS_MAPPING[districtId];
    const knMapping = TRAINED_CROPS_MAPPING_KANNADA[districtId];
    if (!engMapping || !knMapping) return displayedCrop;
    const marketKey = typeof marketRaw === 'string' ? marketRaw : (marketRaw.id || marketRaw.code || marketRaw.name || String(marketRaw));
    const engList = engMapping[marketKey] || [];
    const knList = knMapping[marketKey] || [];
    const idx = knList.findIndex((x) => x === displayedCrop);
    if (idx !== -1 && engList[idx]) return engList[idx];
    const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const nDisplayed = norm(displayedCrop);
    for (let i = 0; i < knList.length; i += 1) {
      if (norm(knList[i]) === nDisplayed && engList[i]) return engList[i];
    }
    return displayedCrop;
  };

  const getMarketApiKey = (market) => {
    if (!market) return "";
    if (typeof market === "string") return market;
    if (market.code) return market.code;
    if (market.id) return market.id;
    if (market.name) return typeof market.name === "object" ? market.name.en || market.name : market.name;
    if (market.label) return typeof market.label === "object" ? market.label.en || market.label : market.label;
    return String(market);
  };

  const Spinner = ({ size = 20 }) => (
    <svg className="animate-spin text-green-700" style={{ width: size, height: size }} viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
  );

  const getMarketName = (market) => {
    if (!market) return "";
    if (typeof market === "string") {
      if (currentLang === "kn") {
        const t = MARKET_TRANSLATIONS.markets[market] || MARKET_TRANSLATIONS.markets[market.trim()];
        if (t && t.kn) return t.kn;
      }
      return market;
    }
    if (market.name && typeof market.name === "object") return market.name[currentLang] || market.name.en || market.name;
    if (market.name && typeof market.name === "string") return market.name;
    if (market.label) return market.label[currentLang] || market.label.en || market.label;
    return market.code || market.id || String(market);
  };

  const getCropName = (crop) => {
    if (!crop) return "";
    if (typeof crop === "string") {
      if (currentLang === "kn") {
        const t = MARKET_TRANSLATIONS.crops[crop] || MARKET_TRANSLATIONS.crops[crop.trim()];
        if (t && t.kn) return t.kn;
      }
      return crop;
    }
    if (crop.name && typeof crop.name === "object") return crop.name[currentLang] || crop.name.en || crop.name;
    if (crop.name && typeof crop.name === "string") return crop.name;
    if (crop.label) return crop.label[currentLang] || crop.label.en || crop.label;
    return crop.code || crop.id || String(crop);
  };

  useEffect(() => {
    setDistrictsData(FALLBACK_DISTRICTS);
    setError(null);
  }, []);

  useEffect(() => {
    if (selectedDistrictIndex == null) return;
    const districtEntry = districtsData[selectedDistrictIndex];
    if (!districtEntry) return;
    const hasMarkets = Array.isArray(districtEntry.markets) && districtEntry.markets.length > 0;
    if (hasMarkets || !MARKET_BASE) return;

    let mounted = true;
    const controller = new AbortController();
    const tid = setTimeout(() => controller.abort(), TIMEOUT_MS);

    (async () => {
      try {
        const districtName = encodeURIComponent(districtEntry.id || districtEntry.label?.en || districtEntry.label || "");
        const res = await fetch(`${MARKET_BASE}/district/${districtName}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const markets = Array.isArray(json.markets) ? json.markets : (Array.isArray(json) ? json : []);
        if (!mounted) return;
        setDistrictsData((prev) => {
          const copy = prev.slice();
          copy[selectedDistrictIndex] = {
            ...copy[selectedDistrictIndex],
            markets
          };
          return copy;
        });
      } catch (e) {
        console.debug("District fetch failed", e);
      } finally {
        clearTimeout(tid);
      }
    })();

    return () => {
      mounted = false;
      clearTimeout(tid);
      controller.abort();
    };
  }, [selectedDistrictIndex, districtsData, MARKET_BASE]);

  useEffect(() => {
    if (selectedDistrictIndex == null || selectedMarketIndex == null) return;
    setError(null);
  }, [selectedMarketIndex, selectedDistrictIndex]);

  const fetchPrices = async (cropName, market, districtId, marketRaw) => {
    setLoadingCrop(cropName);
    setError(null);

    if (!MARKET_BASE) {
      setError("Market API base URL not configured (REACT_APP_MARKET_API_URL or REACT_APP_API_URL)");
      setLoadingCrop(null);
      return;
    }

    const marketName = typeof market === 'string' ? market : getMarketName(market);
    const cropDisplayName = typeof cropName === 'string' ? cropName : getCropName(cropName);
    if (!marketName || !cropDisplayName) {
      setError("Invalid market or crop");
      setLoadingCrop(null);
      return;
    }

    const endpoint = `${MARKET_BASE.replace(/\/+$/g, "")}/prices/${encodeURIComponent(marketName)}/${encodeURIComponent(cropDisplayName)}`;

    let attempt = 0;
    const controllers = [];

    const doFetch = async () => {
      attempt += 1;
      const controller = new AbortController();
      controllers.push(controller);
      const tid = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        const res = await fetch(endpoint, { signal: controller.signal });
        clearTimeout(tid);
        if (!res.ok) {
          const txt = await res.text().catch(() => "");
          throw new Error(`Server error ${res.status}${txt ? `: ${txt}` : ""}`);
        }
        const json = await res.json();
        if (json && json.prices) {
          setPriceData((prev) => ({
            ...prev,
            [cropName]: {
              current: json.prices.current,
              day_30: json.prices.day_30,
              day_60: json.prices.day_60,
              day_90: json.prices.day_90
            }
          }));
          setError(null);
          return;
        }
        throw new Error("Unexpected backend response");
      } catch (err) {
        clearTimeout(tid);
        if (err.name === "AbortError") {
          if (attempt < MAX_RETRIES) {
            setError(`Request timed out (attempt ${attempt}/${MAX_RETRIES}). Retrying...`);
            await sleep(500 * Math.pow(2, attempt - 1));
            return doFetch();
          }
          setError("Request timed out");
        } else {
          if (attempt < MAX_RETRIES) {
            setError(`${err.message || 'Failed to fetch prices'} (attempt ${attempt}/${MAX_RETRIES}). Retrying...`);
            await sleep(500 * Math.pow(2, attempt - 1));
            return doFetch();
          }
          setError(err.message || "Failed to fetch prices");
        }
      }
    };

    try {
      await doFetch();
    } finally {
      controllers.forEach((c) => c.abort());
      setLoadingCrop(null);
    }
  };

  const removeCropPrice = (cropName) => {
    setPriceData((prev) => {
      const updated = { ...prev };
      delete updated[cropName];
      return updated;
    });
  };

  const renderDistrictLabel = (d, idx) =>
    d?.label?.[currentLang] || d?.label?.en || d?.name || d?.id || `District ${idx + 1}`;

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-900 mb-2">
            {currentLang === "kn" ? "ಮಾರ್ಕೆಟ್ ಬೆಲೆ ಭವಿಷ್ಯ" : "Market Price Prediction"}
          </h1>
          <p className="text-gray-600">
            {currentLang === "kn" ? "ಪ್ರಸ್ತುತ ಬೆಲೆ ಮತ್ತು 30 ದಿನಗಳ ಭವಿಷ್ಯ" : "Current and 30-day price forecasts"}
          </p>
        </div>

        {selectedDistrictIndex == null ? (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {currentLang === "kn" ? "ಜಿಲ್ಲೆ ಆಯ್ಕೆ ಮಾಡಿ" : "Select District"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {districtsData && districtsData.length > 0 ? (
                districtsData.map((district, idx) => (
                  <button
                    key={district.id || idx}
                    onClick={() => setSelectedDistrictIndex(idx)}
                    className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all border-2 border-green-200 hover:border-green-500"
                    type="button"
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">🌾</div>
                      <h3 className="font-bold text-lg text-green-900">
                        {renderDistrictLabel(district, idx)}
                      </h3>
                      <p className="text-sm text-gray-600 mt-2">
                        {Array.isArray(district.markets) ? district.markets.length : 0}{" "}
                        {currentLang === "kn" ? "ಮಂಡಿಗಳು" : "Markets"}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="col-span-full">
                  <div className="max-w-2xl mx-auto bg-yellow-50 rounded-lg p-6 shadow border-l-4 border-yellow-400">
                    <h4 className="font-bold text-yellow-700 mb-2">{currentLang === "kn" ? "ಜಿಲ್ಲೆಗಳು ಲಭ್ಯವಿಲ್ಲ" : "No districts available"}</h4>
                    <p className="text-gray-700 mb-2">
                      {currentLang === "kn"
                        ? "ದಯವಿಟ್ಟು `REACT_APP_MARKET_API_URL` ಅನ್ನು ಸಂರಚಿಸಿ ಅಥವಾ ಬ್ಯಾಕ್‌ಎಂಡ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ."
                        : "Please configure `REACT_APP_MARKET_API_URL` or check the market backend."}
                    </p>
                    {!MARKET_BASE && (
                      <p className="text-sm text-gray-500">Set <code>REACT_APP_MARKET_API_URL</code> in your environment (or REACT_APP_API_URL).</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => {
                  if (selectedMarketIndex != null) {
                    setSelectedMarketIndex(null);
                    setPriceData({});
                    setError(null);
                    return;
                  }
                  setSelectedDistrictIndex(null);
                  setSelectedMarketIndex(null);
                  setPriceData({});
                  setError(null);
                }}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold"
                type="button"
              >
                ← {currentLang === "kn" ? "ಹಿಂದೆ" : "Back"}
              </button>
              <h2 className="text-2xl font-bold text-gray-800">
                {renderDistrictLabel(districtsData[selectedDistrictIndex], selectedDistrictIndex)} - {currentLang === "kn" ? "ಮಂಡಿ ಬೆಲೆಗಳು" : "Market Prices"}
              </h2>
            </div>

            <div>
              {selectedMarketIndex == null ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.isArray(districtsData[selectedDistrictIndex]?.markets) && districtsData[selectedDistrictIndex].markets.length > 0 ? (
                    districtsData[selectedDistrictIndex].markets.map((marketRaw, mIdx) => {
                      const marketDisplay = getMarketName(marketRaw);
                      const marketKey = (marketRaw && (marketRaw.code || marketRaw.id)) || marketDisplay || `market-${mIdx}`;
                      return (
                        <button
                          key={marketKey}
                          type="button"
                          onClick={() => { setSelectedMarketIndex(mIdx); setPriceData({}); setError(null); }}
                          className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all border-2 border-green-200 hover:border-green-500 text-left"
                        >
                          <div className="text-2xl mb-2">📍</div>
                          <div className="font-bold text-lg text-green-900">{marketDisplay}</div>
                          <div className="text-sm text-gray-600 mt-2">{currentLang === 'kn' ? 'ಮಂಡಿ' : 'Market'}</div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="col-span-full bg-yellow-50 p-4 rounded">{currentLang === 'kn' ? 'ಮಂಡಿಗಳು ಲಭ್ಯವಿಲ್ಲ' : 'No markets available for this district'}</div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                      <h3 className="text-xl font-bold text-green-900">📍 {getMarketName(districtsData[selectedDistrictIndex].markets[selectedMarketIndex])}</h3>
                      <div className="w-64">
                        <input
                          type="search"
                          aria-label={currentLang === 'kn' ? 'ಶೋಧನೆ' : 'Search crops'}
                          placeholder={currentLang === 'kn' ? 'ಕೃಷಿ ಹುಡುಕಿ...' : 'Search crops...'}
                          value={cropQuery}
                          onChange={(e) => setCropQuery(e.target.value)}
                          className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-green-300"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700">
                        {error}
                      </div>
                    )}

                    {Object.keys(priceData).length > 0 && (
                      <div className="mb-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                        <h4 className="font-bold text-blue-900 mb-3">
                          {currentLang === 'kn' ? 'ಹೋಲಿಸುವ ಬೆಲೆಗಳು' : 'Comparison Prices'}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {Object.entries(priceData).map(([cropName, prices]) => (
                            <div key={cropName} className="bg-white p-4 rounded-lg shadow-md border-l-4 border-green-500">
                              <div className="flex items-start justify-between mb-2">
                                <h5 className="font-bold text-green-900">🌱 {getCropName(cropName)}</h5>
                                <button
                                  type="button"
                                  onClick={() => removeCropPrice(cropName)}
                                  className="text-red-500 hover:text-red-700 font-bold text-lg"
                                  title={currentLang === 'kn' ? 'ತೆಗೆದುಹಾಕಿ' : 'Remove'}
                                >
                                  ✕
                                </button>
                              </div>
                              <div className="space-y-2">
                                <div>
                                  <div className="text-xs text-gray-600">{currentLang === "kn" ? "ಪ್ರಸ್ತುತ" : "Current"}</div>
                                  <div className="text-lg font-bold text-green-700">₹{prices.current || "—"} / quintal</div>
                                </div>
                                <div>
                                  <div className="text-xs text-gray-600">{currentLang === "kn" ? "30 ದಿನಗಳ ನಂತರ" : "30 Days"}</div>
                                  <div className="text-lg font-bold text-blue-700">₹{prices.day_30 || "—"} / quintal</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {(() => {
                        const districtId = districtsData[selectedDistrictIndex]?.id;
                        const marketRaw = districtsData[selectedDistrictIndex]?.markets[selectedMarketIndex];
                        const cropsSource = getCropsForMarket(districtId, marketRaw);

                        if (!cropsSource || cropsSource.length === 0) {
                          return <div className="col-span-full bg-yellow-50 p-4 rounded">{currentLang === 'kn' ? 'ಈ ಮಂಡಿಗೆ ಯಾವುದೇ ಬೆಳೆಗಳು ಲಭ್ಯವಿಲ್ಲ' : 'No crops available for this market'}</div>;
                        }

                        const q = (cropQuery || "").trim().toLowerCase();
                        const filtered = q
                          ? cropsSource.filter((c) => getCropName(c).toLowerCase().includes(q))
                          : cropsSource;

                        if (filtered.length === 0) {
                          return <div className="col-span-full text-center text-gray-500">{currentLang === 'kn' ? 'ಯಾವುದೇ ಬೆಳೆಗಳು ಸೇರಲಿಲ್ಲ' : 'No crops match your search'}</div>;
                        }

                        return filtered.map((cropName, cIdx) => {
                          const cropKey = `${cropName}-${cIdx}`;
                          const isLoading = loadingCrop === cropName;
                          return (
                            <button
                              key={cropKey}
                              type="button"
                              onClick={() => {
                                const districtId = districtsData[selectedDistrictIndex]?.id;
                                const marketRaw = districtsData[selectedDistrictIndex]?.markets[selectedMarketIndex];
                                fetchPrices(cropName, getMarketApiKey(marketRaw), districtId, marketRaw);
                              }}
                              className="p-5 rounded-lg border transition-all text-left bg-white border-green-200 hover:shadow-lg hover:border-green-500"
                            >
                              <h4 className="font-bold text-lg text-green-900 mb-3">🌱 {getCropName(cropName)}</h4>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const districtId = districtsData[selectedDistrictIndex]?.id;
                                  const marketRaw = districtsData[selectedDistrictIndex]?.markets[selectedMarketIndex];
                                  fetchPrices(cropName, getMarketApiKey(marketRaw), districtId, marketRaw);
                                }}
                                className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold"
                              >
                                {isLoading ? (
                                  <span className="inline-flex items-center gap-2">
                                    <Spinner size={14} />
                                    {currentLang === 'kn' ? 'ಲೋಡಿಂಗ್...' : 'Loading...'}
                                  </span>
                                ) : (
                                  currentLang === 'kn' ? 'ಬೆಲೆಗಳನ್ನು ಪಡೆಯಿರಿ' : 'Fetch Prices'
                                )}
                              </button>
                              <p className="text-xs text-gray-500 mt-2 italic">
                                {currentLang === 'kn' ? 'ತುಲನೆ ಮಂಡಿಗೆ ಸೇರಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ' : 'Click to add to comparison'}
                              </p>
                            </button>
                          );
                        });
                      })()}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        <div className="mt-12 max-w-2xl mx-auto bg-green-50 rounded-lg p-6 shadow border-l-4 border-green-600">
          <h4 className="font-bold text-green-700 mb-2">
            {currentLang === "kn" ? "ಸಹಾಯ ಬೇಕೇ?" : "Need Help?"}
          </h4>
          <p className="text-gray-700 mb-3">
            {currentLang === "kn"
              ? "ಮಾರ್ಕೆಟ್ ಬೆಲೆಗಳು ಮುಕ್ತವಾಗಿ ಉದ್ದೇಶವಾಗಿ ಸಹಾಯ ಮಾಡುವ ಮಾಡುವುದು ಹೇಗೆ ಕಳಕೂ:"
              : "For queries about market prices or predictions, contact our support:"}
          </p>
          <div className="font-bold text-green-900 text-lg">
            <span className="mr-2">📞</span>
            <span>1800-123-4567</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPrice;
