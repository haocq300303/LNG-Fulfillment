import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import common_en from './locales/en/common.json';
import header_en from './locales/en/header.json';
import login_en from './locales/en/login.json';
import order_en from './locales/en/order.json';

import common_vi from './locales/vi/common.json';
import header_vi from './locales/vi/header.json';
import login_vi from './locales/vi/login.json';
import order_vi from './locales/vi/order.json';

const resources = {
  en: {
    common: common_en,
    header: header_en,
    login: login_en,
    order: order_en,
  },
  vi: {
    common: common_vi,
    header: header_vi,
    login: login_vi,
    order: order_vi,
  },
};

i18n
  .use(LanguageDetector) 
  .use(initReactI18next)
  .init({
    resources,
    
    fallbackLng: 'vi', 

    detection: {
      order: ['localStorage', 'navigator'], 
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng', 
    },

    defaultNS: 'common',
    ns: ['common', 'header', 'login', 'order'],

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;