import React from 'react';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  return (
    <header style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.logoContainer}>
          {/* Use image from public folder */}
          <img
            src="/logo.png"
            alt="RaithaMarga Logo"
            style={styles.logo}
          />
          <div>
            <h1 style={styles.title}>RaithaMarga</h1>
            <p style={styles.subtitle}>
              {currentLang === 'kn'
                ? 'ರೈತನ ಮಾರ್ಗ - ಕೃಷಿ ಪರಿಹಾರ'
                : 'AI Solution for Farmers'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    background: 'linear-gradient(135deg, #2c5f2d, #1b3c1c)',
    color: '#fff',
    padding: '12px 20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    objectFit: 'cover',
  },
  title: {
    margin: 0,
    fontSize: 24,
    fontWeight: 700,
  },
  subtitle: {
    margin: 0,
    fontSize: 12,
    opacity: 0.9,
  },
};

export default Header;
