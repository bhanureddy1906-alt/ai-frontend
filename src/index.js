import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './design-system.css';
import './i18n';        // i18n side-effect import
import App from './App';

// Set document title
document.title = 'RaithaMarga - AI Solution for Farmers';

// Ensure favicon exists or create one
function setFavicon(href) {
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.appendChild(favicon);
  }
  favicon.href = href;
}

// Set favicon to agriculture logo
setFavicon('/logo.svg');

// Set theme color for mobile browsers
function setThemeColor(color) {
  let metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (!metaThemeColor) {
    metaThemeColor = document.createElement('meta');
    metaThemeColor.name = 'theme-color';
    document.head.appendChild(metaThemeColor);
  }
  metaThemeColor.setAttribute('content', color);
}

setThemeColor('#2c5f2d');

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);

  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  // Optional: simple fallback log if root is missing
  // eslint-disable-next-line no-console
  console.error('Root element with id "root" not found in index.html');
}
