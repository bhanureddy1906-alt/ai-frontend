import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { loginFarmer, registerFarmer, forgotPassword } from "../services/api";

const FarmerAuth = ({ onLoginSuccess, isOpen, onClose }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n?.language || "en";

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  const [formData, setFormData] = useState({ phone_number: "", password: "", name: "", language: currentLang });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone_number") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validatePhone = (phone) => /^\d{10}$/.test(phone);

  const resetForm = () => {
    setFormData({ phone_number: "", password: "", name: "", language: currentLang });
    setShowPassword(false);
    setError(null);
    setSuccess(null);
  };

  const handleLogin = async (e) => {
    e && e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!validatePhone(formData.phone_number)) {
      setError(currentLang === "kn" ? "10 ಅಂಕಿ ಫೋನ್ ನಂಬರ್ ಬೇಕು" : "Please enter 10-digit phone number");
      setLoading(false);
      return;
    }

    try {
      const data = await loginFarmer(formData.phone_number, formData.password);
      setSuccess(currentLang === "kn" ? "✅ ಲಾಗಿನ್ ಯಶಸ್ವಿ" : "✅ Login successful");
      setTimeout(() => {
        onLoginSuccess && onLoginSuccess(data.farmer);
        onClose && onClose();
        resetForm();
      }, 700);
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!validatePhone(formData.phone_number)) {
      setError(currentLang === "kn" ? "10 ಅಂಕಿ ಫೋನ್ ನಂಬರ್ ಬೇಕು" : "Please enter 10-digit phone number");
      setLoading(false);
      return;
    }

    try {
      const data = await registerFarmer(formData.phone_number, formData.password, formData.name, formData.language);
      setSuccess(currentLang === "kn" ? "✅ ನೋಂದಣಿ ಯಶಸ್ವಿ" : "✅ Registration successful");
      setTimeout(() => {
        onLoginSuccess && onLoginSuccess(data.farmer);
        onClose && onClose();
        resetForm();
      }, 700);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e && e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!validatePhone(formData.phone_number)) {
      setError(currentLang === "kn" ? "10 ಅಂಕಿ ಫೋನ್ ನಂಬರ್ ಬೇಕು" : "Please enter 10-digit phone number");
      setLoading(false);
      return;
    }

    if (!formData.password || formData.password.length < 6) {
      setError(currentLang === "kn" ? "ದಯವಿಟ್ಟು 6 ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ನೀಡಿ" : "Please provide a password of at least 6 characters");
      setLoading(false);
      return;
    }

    if (formData.password !== confirmPassword) {
      setError(currentLang === "kn" ? "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಶೋಧಿಸಲಿಲ್ಲ" : "Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      await forgotPassword(formData.phone_number, formData.password);
      setSuccess(currentLang === "kn" ? "✅ ಪಾಸ್‌ವರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ" : "✅ Password changed successfully");
      setTimeout(() => {
        setIsForgotPassword(false);
        resetForm();
      }, 900);
    } catch (err) {
      setError(err.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 p-8 relative">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-green-700 mb-2">🌾</h2>
          <h1 className="text-2xl font-bold text-gray-800">{isLogin ? (currentLang === "kn" ? "ಲಾಗಿನ್" : "Login") : (currentLang === "kn" ? "ನೋಂದಣಿ" : "Register")}</h1>
          <p className="text-sm text-gray-600 mt-1">{currentLang === "kn" ? "ಸರಳ ಫೋನ್ + ಪಾಸ್‌ವರ್ಡ್ ಲಾಗಿನ್" : "Simple phone + password login"}</p>
        </div>

        {isForgotPassword ? (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "📱 ಫೋನ್ ನಂಬರ್" : "📱 Phone Number"}<span className="text-red-500 ml-1">*</span></label>
              <input type="tel" name="phone_number" value={formData.phone_number} onChange={handleInputChange} placeholder={currentLang === "kn" ? "9876543210" : "10-digit number"} maxLength={10} inputMode="numeric" className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "🔐 ಹೊಸ ಪಾಸ್‌ವರ್ಡ್" : "🔐 New Password"}<span className="text-red-500 ml-1">*</span></label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleInputChange} placeholder={currentLang === "kn" ? "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್" : "New password"} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500 pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-600">{showPassword ? "👁️" : "👁️‍🗨️"}</button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "🔐 ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ" : "Confirm New Password"}<span className="text-red-500 ml-1">*</span></label>
              <input type={showPassword ? "text" : "password"} name="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder={currentLang === "kn" ? "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಣ" : "Confirm password"} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500" />
            </div>

            {error && <div className="bg-red-100 border-l-4 border-red-500 p-3 rounded"><p className="text-red-700 text-sm">❌ {error}</p></div>}
            {success && <div className="bg-green-100 border-l-4 border-green-500 p-3 rounded"><p className="text-green-700 text-sm">{success}</p></div>}

            <div className="flex gap-2">
              <button type="submit" disabled={loading} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg disabled:bg-gray-400 transition">{loading ? (currentLang === "kn" ? "ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ..." : "Resetting...") : (currentLang === "kn" ? "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಿ" : "Reset Password")}</button>
              <button type="button" onClick={() => { setIsForgotPassword(false); setError(null); setSuccess(null); resetForm(); }} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-lg">{currentLang === "kn" ? "ರದ್ದುಮಾಡಿ" : "Cancel"}</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "📱 ಫೋನ್ ನಂಬರ್" : "📱 Phone Number"}<span className="text-red-500 ml-1">*</span></label>
              <input type="tel" name="phone_number" value={formData.phone_number} onChange={handleInputChange} placeholder={currentLang === "kn" ? "9876543210" : "10-digit number"} maxLength={10} inputMode="numeric" className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "🔐 ಪಾಸ್‌ವರ್ಡ್" : "🔐 Password"}<span className="text-red-500 ml-1">*</span></label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleInputChange} placeholder={currentLang === "kn" ? "ಯಾವುದೇ ಪಾಸ್‌ವರ್ಡ್" : "Any password"} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500 pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-600">{showPassword ? "👁️" : "👁️‍🗨️"}</button>
              </div>
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "👤 ಹೆಸರು (ಐಚ್ಛಿಕ)" : "👤 Name (Optional)"}</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder={currentLang === "kn" ? "ರಾಮೇಶ್ ಕುಮಾರ್" : "Your name"} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{currentLang === "kn" ? "🗣️ ಭಾಷೆ" : "🗣️ Language"}</label>
                  <select name="language" value={formData.language} onChange={handleInputChange} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500">
                    <option value="en">English</option>
                    <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  </select>
                </div>
              </>
            )}

            {error && <div className="bg-red-100 border-l-4 border-red-500 p-3 rounded"><p className="text-red-700 text-sm">❌ {error}</p></div>}
            {success && <div className="bg-green-100 border-l-4 border-green-500 p-3 rounded"><p className="text-green-700 text-sm">{success}</p></div>}

            {isLogin ? (
              <>
                <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg disabled:bg-gray-400 transition">{loading ? (currentLang === "kn" ? "ಪ್ರವೇಶಿಸುತ್ತಿದೆ..." : "Loading...") : (currentLang === "kn" ? "ಲಾಗಿನ್ ಮಾಡಿ" : "Login")}</button>
                <div className="text-right mt-2">
                  <button type="button" onClick={() => { setIsForgotPassword(true); setError(null); setSuccess(null); }} className="text-sm text-gray-600 hover:underline">{currentLang === "kn" ? "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತೀರಾ?" : "Forgot password?"}</button>
                </div>
              </>
            ) : (
              <button type="button" onClick={handleRegister} disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg disabled:bg-gray-400 transition">{loading ? (currentLang === "kn" ? "ನೋಂದಣಿಯಾಗಿದೆ..." : "Processing...") : (currentLang === "kn" ? "ನೋಂದಣಿ ಮಾಡಿ" : "Register")}</button>
            )}
          </form>
        )}

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            {isLogin ? (currentLang === "kn" ? "ನೋಂದಣಿ ಇಲ್ಲವೇ? " : "Don't have an account? ") : (currentLang === "kn" ? "ಹಾಗಿದ್ದರೆ? " : "Already have an account? ")}
            <button type="button" onClick={() => { setIsLogin(!isLogin); setError(null); setSuccess(null); resetForm(); }} className="text-green-600 font-bold hover:underline">{isLogin ? (currentLang === "kn" ? "ಈಗ ನೋಂದಣಿ ಮಾಡಿ" : "Register now") : (currentLang === "kn" ? "ಲಾಗಿನ್ ಮಾಡಿ" : "Login here")}</button>
          </p>
        </div>

        <button onClick={() => { onClose && onClose(); resetForm(); }} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">✕</button>
      </div>
    </div>
  );
};

export default FarmerAuth;
