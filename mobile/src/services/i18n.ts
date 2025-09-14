import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      home: 'Home',
      cart: 'Cart',
      profile: 'Profile',
      addToCart: 'Add to Cart',
    },
  },
  hi: {
    translation: {
      home: 'होम',
      cart: 'कार्ट',
      profile: 'प्रोफ़ाइल',
      addToCart: 'कार्ट में जोड़ें',
    },
  },
};

export function initI18n() {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources,
      lng: 'en',
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
    });
  }
}

