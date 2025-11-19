import { Label } from '@/components/ui/label';
import { Globe } from 'lucide-react';
import { translations } from './translations';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧', voiceLang: 'en-US' },
  { code: 'es', name: 'Español', flag: '🇪🇸', voiceLang: 'es-ES' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', voiceLang: 'fr-FR' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', voiceLang: 'de-DE' },
  { code: 'zh', name: '中文', flag: '🇨🇳', voiceLang: 'zh-CN' },
  { code: 'ja', name: '日本語', flag: '🇯🇵', voiceLang: 'ja-JP' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦', voiceLang: 'ar-SA' },
  { code: 'pt', name: 'Português', flag: '🇧🇷', voiceLang: 'pt-BR' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺', voiceLang: 'ru-RU' },
];

export default function LanguageSelector({ selectedLanguage, onLanguageChange }) {
  const t = translations[selectedLanguage] || translations.en;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-5 h-5 text-white/70" />
        <Label className="text-white/90">{t.language}</Label>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {languages.map(lang => (
          <button
            key={lang.code}
            onClick={() => onLanguageChange(lang.code, lang.voiceLang)}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
              selectedLanguage === lang.code
                ? 'border-white/50 bg-white/10'
                : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'
            }`}
          >
            <span className="text-2xl">{lang.flag}</span>
            <span className="text-white/90 text-sm font-medium">{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { languages };