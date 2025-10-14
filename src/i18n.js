import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// We'll import the translation files here in the next step
const resources = {
  en: {
    translation: {}
  },
  hi: {
    translation: {}
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en', // use english if selected language is missing a key

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;