import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Nav
    'nav.dashboard': 'Dashboard',
    'nav.workflows': 'Workflows',
    'nav.marketplace': 'Marketplace',
    'nav.studio': 'Studio',
    'nav.settings': 'Settings',
    // Dashboard
    'dash.title': 'Command Center',
    'dash.subtitle': 'Operative Overview',
    'dash.active_flows': 'Total Active Flows',
    'dash.efficiency': 'Time Efficiency',
    'dash.transmissions': 'Active Transmissions',
    'dash.new_engine': 'New Engine',
    // Landing
    'hero.title': 'Automate the boring.',
    'hero.highlight': 'Focus on the Art.',
    'hero.desc': 'The professional orchestration engine for digital production. Seamlessly integrate your tools, automate manual pipelines, and scale without friction.',
    'hero.cta': 'Access Dashboard',
    'hero.watch': 'Watch Keynote',
    // Settings
    'settings.title': 'System Configuration',
    'settings.subtitle': 'Core Environment Settings',
    'settings.language': 'Interface Language',
    'settings.language.desc': 'Select your preferred operative language',
    'settings.appearance': 'Appearance',
    'settings.notifications': 'Notifications',
    'settings.security': 'Security',
    'settings.save': 'Save Changes',
    'settings.logout': 'Logout',
    // Login
    'login.welcome': 'Welcome Back',
    'login.subtitle': 'Kinetic Engine Architecture',
    'login.email': 'Email Address',
    'login.password': 'Password',
    'login.remember': 'Remember me',
    'login.forgot': 'Forgot password?',
    'login.submit': 'Sign In',
  },
  es: {
    // Nav
    'nav.dashboard': 'Panel',
    'nav.workflows': 'Flujos',
    'nav.marketplace': 'Mercado',
    'nav.studio': 'Estudio',
    'nav.settings': 'Ajustes',
    // Landing
    'hero.title': 'Automatiza lo aburrido.',
    'hero.highlight': 'Enfócate en el Arte.',
    'hero.desc': 'El motor de orquestación profesional para la producción digital. Integra tus herramientas sin problemas, automatiza flujos manuales y escala sin fricciones.',
    'hero.cta': 'Acceder al Panel',
    'hero.watch': 'Ver Presentación',
    // Dashboard
    'dash.title': 'Centro de Mando',
    'dash.subtitle': 'Resumen Operativo',
    'dash.active_flows': 'Flujos Activos Totales',
    'dash.efficiency': 'Eficiencia Temporal',
    'dash.transmissions': 'Transmisiones Activas',
    'dash.new_engine': 'Nuevo Motor',
    // Settings
    'settings.title': 'Configuración del Sistema',
    'settings.subtitle': 'Ajustes del Entorno Principal',
    'settings.language': 'Idioma de Interfaz',
    'settings.language.desc': 'Selecciona tu idioma operativo preferido',
    'settings.appearance': 'Apariencia',
    'settings.notifications': 'Notificaciones',
    'settings.security': 'Seguridad',
    'settings.save': 'Guardar Cambios',
    'settings.logout': 'Cerrar Sesión',
    // Login
    'login.welcome': 'Bienvenido de nuevo',
    'login.subtitle': 'Arquitectura de Motor Cinético',
    'login.email': 'Correo Electrónico',
    'login.password': 'Contraseña',
    'login.remember': 'Recordarme',
    'login.forgot': '¿Olvidaste tu contraseña?',
    'login.submit': 'Iniciar Sesión',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es'); // Default to Spanish as requested earlier

  const t = (key: string) => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
