import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// English translations
import enCommon from './locales/en/common.json';
import enAuth from './locales/en/auth.json';
import enNav from './locales/en/nav.json';
import enModules from './locales/en/modules.json';
import enMfa from './locales/en/mfa.json';
import enHome from './locales/en/home.json';
import enFooter from './locales/en/footer.json';

// French translations
import frCommon from './locales/fr/common.json';
import frAuth from './locales/fr/auth.json';
import frNav from './locales/fr/nav.json';
import frModules from './locales/fr/modules.json';
import frMfa from './locales/fr/mfa.json';
import frHome from './locales/fr/home.json';
import frFooter from './locales/fr/footer.json';

// Spanish translations
import esCommon from './locales/es/common.json';
import esAuth from './locales/es/auth.json';
import esNav from './locales/es/nav.json';
import esModules from './locales/es/modules.json';
import esMfa from './locales/es/mfa.json';
import esHome from './locales/es/home.json';
import esFooter from './locales/es/footer.json';

// Portuguese translations
import ptCommon from './locales/pt/common.json';
import ptAuth from './locales/pt/auth.json';
import ptNav from './locales/pt/nav.json';
import ptModules from './locales/pt/modules.json';
import ptMfa from './locales/pt/mfa.json';
import ptHome from './locales/pt/home.json';
import ptFooter from './locales/pt/footer.json';

// Arabic translations
import arCommon from './locales/ar/common.json';
import arAuth from './locales/ar/auth.json';
import arNav from './locales/ar/nav.json';
import arModules from './locales/ar/modules.json';
import arMfa from './locales/ar/mfa.json';
import arHome from './locales/ar/home.json';
import arFooter from './locales/ar/footer.json';

// Swahili translations
import swCommon from './locales/sw/common.json';
import swAuth from './locales/sw/auth.json';
import swNav from './locales/sw/nav.json';
import swModules from './locales/sw/modules.json';
import swMfa from './locales/sw/mfa.json';
import swHome from './locales/sw/home.json';
import swFooter from './locales/sw/footer.json';

const resources = {
  en: {
    common: enCommon,
    auth: enAuth,
    nav: enNav,
    modules: enModules,
    mfa: enMfa,
    home: enHome,
    footer: enFooter
  },
  fr: {
    common: frCommon,
    auth: frAuth,
    nav: frNav,
    modules: frModules,
    mfa: frMfa,
    home: frHome,
    footer: frFooter
  },
  es: {
    common: esCommon,
    auth: esAuth,
    nav: esNav,
    modules: esModules,
    mfa: esMfa,
    home: esHome,
    footer: esFooter
  },
  pt: {
    common: ptCommon,
    auth: ptAuth,
    nav: ptNav,
    modules: ptModules,
    mfa: ptMfa,
    home: ptHome,
    footer: ptFooter
  },
  ar: {
    common: arCommon,
    auth: arAuth,
    nav: arNav,
    modules: arModules,
    mfa: arMfa,
    home: arHome,
    footer: arFooter
  },
  sw: {
    common: swCommon,
    auth: swAuth,
    nav: swNav,
    modules: swModules,
    mfa: swMfa,
    home: swHome,
    footer: swFooter
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'auth', 'nav', 'modules', 'mfa', 'home', 'footer'],
    
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },

    interpolation: {
      escapeValue: false
    },

    react: {
      useSuspense: false
    }
  });

export default i18n;
