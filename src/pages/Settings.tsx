import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Globe,
  Bell,
  Shield,
  User,
  Palette,
  ChevronRight,
  Database,
  Lock,
  Cloud,
  CheckCircle2,
  Moon,
  Sun,
  Sparkles,
  Layout
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme, THEMES, type Theme } from '../contexts/ThemeContext';

type Tab = 'language' | 'appearance' | 'notifications' | 'security' | 'account';

export default function Settings() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>('appearance');

  return (
    <div className="px-6 py-12 lg:px-12 max-w-5xl mx-auto space-y-12">
      <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3 text-primary mb-2">
          <SettingsIcon size={20} className="animate-spin-slow" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">{t('settings.subtitle')}</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-white font-display">{t('settings.title')}</h1>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Navigation Rail */}
        <aside className="lg:col-span-1 space-y-2">
          <SettingsTab icon={<Globe />} label={t('settings.language')} active={activeTab === 'language'} onClick={() => setActiveTab('language')} />
          <SettingsTab icon={<Palette />} label={t('settings.appearance')} active={activeTab === 'appearance'} onClick={() => setActiveTab('appearance')} />
          <SettingsTab icon={<Bell />} label={t('settings.notifications')} active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} />
          <SettingsTab icon={<Shield />} label={t('settings.security')} active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
          <SettingsTab icon={<User />} label={t('nav.me') || 'Account'} active={activeTab === 'account'} onClick={() => setActiveTab('account')} />
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-2 space-y-8">
          {activeTab === 'language' && (
            <section className="glass-card rounded-[40px] p-10 space-y-8">
              <header className="space-y-1">
                <h2 className="text-xl font-bold text-white font-display">{t('settings.language')}</h2>
                <p className="text-sm text-slate-500 italic">Selecciona tu idioma preferido.</p>
              </header>
              <div className="grid grid-cols-2 gap-6">
                <LanguageOption active={language === 'en'} onClick={() => setLanguage('en')} label="English" code="EN-US" />
                <LanguageOption active={language === 'es'} onClick={() => setLanguage('es')} label="Espanol" code="ES-ES" />
              </div>
            </section>
          )}

          {activeTab === 'appearance' && (
            <section className="glass-card rounded-[40px] p-10 space-y-8">
              <header className="space-y-1">
                <h2 className="text-xl font-bold text-white font-display">Apariencia</h2>
                <p className="text-sm text-slate-500 italic">Personaliza el aspecto visual de la aplicacion.</p>
              </header>
              <div className="grid grid-cols-2 gap-4">
                {(Object.entries(THEMES) as [Theme, typeof THEMES[Theme]][]).map(([key, value]) => (
                  <ThemeOption key={key} theme={key as any} active={theme === key} onClick={() => setTheme(key as any)} name={value.name} desc={value.desc} colors={value.colors} />
                ))}
              </div>
            </section>
          )}

          {activeTab === 'notifications' && (
            <section className="glass-card rounded-[40px] p-10 space-y-8">
              <header className="space-y-1">
                <h2 className="text-xl font-bold text-white font-display">Notificaciones</h2>
                <p className="text-sm text-slate-500 italic">Configura como recibes alertas.</p>
              </header>
              <div className="space-y-4">
                <NotificationRow icon={<Bell size={18} />} label="Notificaciones push" enabled default />
                <NotificationRow icon={<Mail size={18} />} label="Email weekly" enabled={false} />
                <NotificationRow icon={<Sparkles size={18} />} label="Actualizaciones del sistema" enabled default />
              </div>
            </section>
          )}

          {activeTab === 'security' && (
            <section className="glass-card rounded-[40px] p-10 space-y-8">
              <header className="space-y-1">
                <h2 className="text-xl font-bold text-white font-display">Seguridad</h2>
                <p className="text-sm text-slate-500 italic">Configuracion de seguridad de la cuenta.</p>
              </header>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-low/30 border border-outline-variant/5">
                  <div className="flex items-center gap-4 text-slate-400">
                    <Lock size={18} />
                    <span className="text-xs font-bold uppercase">Autenticacion 2FA</span>
                  </div>
                  <span className="text-xs font-black text-emerald-400 uppercase">Activo</span>
                </div>
                <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-low/30 border border-outline-variant/5">
                  <div className="flex items-center gap-4 text-slate-400">
                    <Shield size={18} />
                    <span className="text-xs font-bold uppercase">Encriptacion</span>
                  </div>
                  <span className="text-xs font-black text-emerald-400 uppercase">AES-256</span>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'account' && (
            <section className="glass-card rounded-[40px] p-10 space-y-8">
              <header className="space-y-1">
                <h2 className="text-xl font-bold text-white font-display">Cuenta</h2>
                <p className="text-sm text-slate-500 italic">Informacion de tu cuenta.</p>
              </header>
              <div className="p-6 rounded-2xl bg-surface-container-low/30 border border-outline-variant/5 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                  <User size={32} className="text-primary" />
                </div>
                <h3 className="text-lg font-bold text-white">Usuario</h3>
                <p className="text-sm text-slate-500">usuario@ejemplo.com</p>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function SettingsTab({ icon, label, active, onClick }: { icon: any; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center justify-between p-5 rounded-[24px] transition-all group ${active ? 'bg-primary/10 text-primary border border-primary/20' : 'text-slate-500 hover:text-slate-300 hover:bg-surface-container'}`}>
      <div className="flex items-center gap-4">
        <span className={active ? 'text-primary' : 'text-slate-600'}>{icon}</span>
        <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
      </div>
      <ChevronRight size={14} className={active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
    </button>
  );
}

function LanguageOption({ active, onClick, label, code }: { active: boolean; onClick: () => void; label: string; code: string }) {
  return (
    <button onClick={onClick} className={`relative p-8 rounded-[32px] border-2 text-left transition-all ${active ? 'bg-primary/5 border-primary' : 'bg-surface-container border-outline-variant/10 hover:border-slate-700'}`}>
      <div className="flex justify-between items-start">
        <span className={`text-[10px] font-black uppercase ${active ? 'text-primary' : 'text-slate-600'}`}>{code}</span>
        {active && <CheckCircle2 size={24} className="text-primary" />}
      </div>
      <h4 className="text-xl font-bold text-white mt-4">{label}</h4>
    </button>
  );
}

function ThemeOption({ theme, active, onClick, name, desc, colors, ...props }: { theme: any; active: boolean; onClick: () => void; name: string; desc: string; colors: string[] }) {
  return (
    <button onClick={onClick} className={`relative p-6 rounded-3xl border-2 text-left transition-all ${active ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-white/30'}`}>
      <div className="flex gap-1 mb-4">
        {colors.map((c, i) => <div key={i} className="w-6 h-6 rounded-full" style={{ background: c }} />)}
      </div>
      <h4 className="text-base font-bold text-white">{name}</h4>
      <p className="text-xs text-slate-500 mt-1">{desc}</p>
      {active && <CheckCircle2 size={20} className="absolute top-4 right-4 text-primary" />}
    </button>
  );
}

function NotificationRow({ icon, label, enabled, default: def }: { icon: any; label: string; enabled: boolean; default?: boolean }) {
  const [on, setOn] = useState(enabled ?? def ?? false);
  return (
    <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-low/30 border border-outline-variant/5">
      <div className="flex items-center gap-4 text-slate-400">{icon}<span className="text-xs font-bold uppercase">{label}</span></div>
      <button onClick={() => setOn(!on)} className={`w-12 h-6 rounded-full transition-all ${on ? 'bg-primary' : 'bg-slate-700'}`}>
        <motion.div animate={{ x: on ? 24 : 0 }} className="w-5 h-5 bg-white rounded-full" />
      </button>
    </div>
  );
}

function Mail({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
}