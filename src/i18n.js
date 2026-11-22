import i18n from 'i18next';
import { initReactI18next, Translation } from 'react-i18next';
import en from './locales/en.json'
import ar from './locales/ar.json'
import { useLangStore } from './store/langStore';
const resources = {
         en : {translation:en},
         ar : {translation:ar},
}; 

i18n
  .use(initReactI18next) 
  .init({
    resources,
    lng: useLangStore.getState().language,
    fallbackLng : "en",

  });

export default i18n;