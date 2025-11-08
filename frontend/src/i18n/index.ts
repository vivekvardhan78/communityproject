import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  en: {
    translation: {
      appTitle: 'AI-Powered Crop Advisory',
      nav: {
        dashboard: 'Dashboard',
        predictions: 'Predictions',
        optimization: 'Optimization',
        alerts: 'Alerts',
        settings: 'Settings',
        login: 'Login',
      },
      auth: {
        email: 'Email',
        password: 'Password',
        login: 'Login',
      },
    },
  },
  hi: {
    translation: {
      appTitle: 'एआई आधारित फसल सलाह',
      nav: {
        dashboard: 'डैशबोर्ड',
        predictions: 'उपज अनुमान',
        optimization: 'अनुकूलन',
        alerts: 'अलर्ट',
        settings: 'सेटिंग्स',
        login: 'लॉगिन',
      },
      auth: {
        email: 'ईमेल',
        password: 'पासवर्ड',
        login: 'लॉगिन',
      },
    },
  },
}

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })

export default i18n



