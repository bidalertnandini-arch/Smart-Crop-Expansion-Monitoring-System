import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'te';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('app-language');
      return (saved === 'en' || saved === 'te') ? saved : 'en';
    } catch (e) {
      return 'en';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('app-language', lang);
    } catch (e) {
      console.error('Failed to save language', e);
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};


export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Flat dictionary for simplicity
const translations: Record<Language, Record<string, string>> = {
  en: {
    'app.name': 'CropSense AI',
    'app.desc': 'Smart Crop Monitoring',
    'app.tagline': 'Smart Crop Expansion & Monitoring System — Andhra Pradesh Agriculture Department',
    'nav.dashboard': 'Dashboard',
    'nav.state_dashboard': 'State Dashboard',
    'nav.classification': 'Crop Classification',
    'nav.suitability': 'Suitability Analysis',
    'nav.performance': 'Model Performance',
    'nav.analytics': 'District Analytics',
    'nav.advisories': 'Farmer Advisories',
    'nav.schemes': 'Scheme Monitoring',
    'nav.users': 'User Management',
    'nav.data': 'Data Management',
    'nav.datasources': 'Data Sources',
    'nav.farmer.myfarm': 'My Farm',
    'nav.farmer.recommendations': 'Recommendations',
    'nav.farmer.weather': 'Weather Info',
    'nav.farmer.market': 'Market Prices',
    'nav.farmer.messages': 'Advisory Messages',
    'nav.mandal.overview': 'Mandal Overview',
    'nav.mandal.villagemap': 'Village Crop Map',
    'nav.mandal.croptrends': 'Crop Trends',
    'nav.mandal.validation': 'Ground Validation',
    'filter.district': 'Select District',
    'filter.mandal': 'Select Mandal',
    'filter.submit': 'Analyze Region',
    'filter.processing': 'Processing...',
    'overview.total_area': 'Total Area Mapped',
    'overview.accuracy': 'Classification Accuracy',
    'overview.zones': 'Expansion Zones Found',
    'overview.forecast': 'Expansion Forecast (Q4)',
    'overview.active_districts': 'Active Districts',
    'role.admin': 'State Admin',
    'role.admin.desc': 'Full system access — all districts, analytics, model management',
    'role.district': 'District Officer',
    'role.district.desc': 'District-level monitoring — mandal maps, crop distribution, reports',
    'role.mandal': 'Mandal Officer / RSK',
    'role.mandal.desc': 'Ground-level operations — village maps, advisories, validation',
    'role.farmer': 'Farmer',
    'role.farmer.desc': 'Personal farm data — crop suggestions, weather, market prices',
    'map.title': 'Satellite Crop Intelligence',
    'chart.distribution': 'Crop Distribution',
    'chart.ndvi': 'NDVI Temporal Profile — Kharif 2025',
    'chart.suitability': 'Soil-Crop Suitability Matrix',
    'common.search': 'Search...',
    'common.logout': 'Sign Out',
    'common.demo_mode': 'Demo Mode — Select a role to explore the system',
  },
  te: {
    'app.name': 'క్రాప్ సెన్స్ AI',
    'app.desc': 'స్మార్ట్ పంట పర్యవేక్షణ',
    'app.tagline': 'స్మార్ట్ పంట విస్తరణ & పర్యవేక్షణ వ్యవస్థ — ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ',
    'nav.dashboard': 'డాష్‌బోర్డ్',
    'nav.state_dashboard': 'రాష్ట్ర డాష్‌బోర్డ్',
    'nav.classification': 'పంట వర్గీకరణ',
    'nav.suitability': 'అనుకూలత విశ్లేషణ',
    'nav.performance': 'మోడల్ పనితీరు',
    'nav.analytics': 'జిల్లా విశ్లేషణలు',
    'nav.advisories': 'రైతు సలహాలు',
    'nav.schemes': 'పథకాల పర్యవేక్షణ',
    'nav.users': 'వినియోగదారుల నిర్వహణ',
    'nav.data': 'డేటా నిర్వహణ',
    'nav.datasources': 'డేటా మూలాలు',
    'nav.farmer.myfarm': 'నా వ్యవసాయం',
    'nav.farmer.recommendations': 'సిఫార్సులు',
    'nav.farmer.weather': 'వాతావరణ సమాచారం',
    'nav.farmer.market': 'మార్కెట్ ధరలు',
    'nav.farmer.messages': 'అడ్వైజరీ సందేశాలు',
    'nav.mandal.overview': 'మండలం డాష్‌బోర్డ్',
    'nav.mandal.villagemap': 'గ్రామ పటాలు',
    'nav.mandal.croptrends': 'పంట పోకడలు',
    'nav.mandal.validation': 'క్షేత్ర ధృవీకరణ',
    'filter.district': 'జిల్లాను ఎంచుకోండి',
    'filter.mandal': 'మండలాన్ని ఎంచుకోండి',
    'filter.submit': 'ప్రాంతాన్ని విశ్లేషించండి',
    'filter.processing': 'విశ్లేషిస్తుంది...',
    'overview.total_area': 'మ్యాప్ చేయబడిన మొత్తం వైశాల్యం',
    'overview.accuracy': 'వర్గీకరణ ఖచ్చితత్వం',
    'overview.zones': 'గుర్తించబడిన విస్తరణ మండలాలు',
    'overview.forecast': 'విస్తరణ అంచనా (Q4)',
    'overview.active_districts': 'క్రియాశీల జిల్లాలు',
    'role.admin': 'రాష్ట్ర అడ్మిన్',
    'role.admin.desc': 'పూర్తి సిస్టమ్ యాక్సెస్ — అన్ని జిల్లాలు, విశ్లేషణలు, మోడల్ నిర్వహణ',
    'role.district': 'జిల్లా అధికారి',
    'role.district.desc': 'జిల్లా స్థాయి పర్యవేక్షణ — మండల పటాలు, పంట పంపిణీ, నివేదికలు',
    'role.mandal': 'మండల అధికారి / RSK',
    'role.mandal.desc': 'క్షేత్ర స్థాయి కార్యకలాపాలు — గ్రామ పటాలు, సలహాలు, ధృవీకరణ',
    'role.farmer': 'రైతు',
    'role.farmer.desc': 'వ్యక్తిగత వ్యవసాయ డేటా — పంట సూచనలు, వాతావరణం, మార్కెట్ ధరలు',
    'map.title': 'శటిలైట్ క్రాప్ ఇంటెలిజెన్స్',
    'chart.distribution': 'పంట పంపిణీ',
    'chart.ndvi': 'NDVI టెంపోరల్ ప్రొఫైల్ — ఖరీఫ్ 2025',
    'chart.suitability': 'నేల-పంట అనుకూలత మ్యాట్రిక్స్',
    'common.search': 'వెతకండి...',
    'common.logout': 'నిష్క్రమించు',
    'common.demo_mode': 'డెమో మోడ్ — సిస్టమ్‌ను అన్వేషించడానికి పాత్రను ఎంచుకోండి',
  }
};
