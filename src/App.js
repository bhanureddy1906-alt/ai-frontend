import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./i18n";  // <-- THIS LINE IS CRITICAL!
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import CropSuggestion from "./pages/CropSuggestion";
import MarketPrice from "./pages/MarketPrice";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/crop" element={<CropSuggestion />} />
        <Route path="/market" element={<MarketPrice />} />
      </Routes>
    </Router>
  );
}

export default App;
