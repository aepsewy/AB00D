import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Palette, Type, Sparkles } from 'lucide-react';
import { translations } from './translations';

const fontFamilies = {
  inter: { name: 'Inter', family: "'Inter', sans-serif" },
  roboto: { name: 'Roboto', family: "'Roboto', sans-serif" },
  poppins: { name: 'Poppins', family: "'Poppins', sans-serif" },
  montserrat: { name: 'Montserrat', family: "'Montserrat', sans-serif" },
  lato: { name: 'Lato', family: "'Lato', sans-serif" },
  opensans: { name: 'Open Sans', family: "'Open Sans', sans-serif" },
  noto: { name: 'Noto Sans', family: "'Noto Sans', 'Noto Sans JP', 'Noto Sans SC', 'Noto Sans Arabic', sans-serif" },
  system: { name: 'System Default', family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }
};

export default function AppearanceSettings({ preferences, onPreferenceChange, language }) {
  const t = translations[language] || translations.en;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-white/70" />
          <Label className="text-white/90">Solid Colors</Label>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label className="text-white/80 mb-2 block">{t.primaryColor}</Label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={preferences.primaryColor || '#00ffff'}
                onChange={(e) => onPreferenceChange('primaryColor', e.target.value)}
                className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={preferences.primaryColor || '#00ffff'}
                onChange={(e) => onPreferenceChange('primaryColor', e.target.value)}
                className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                placeholder="#00ffff"
              />
            </div>
          </div>

          <div>
            <Label className="text-white/80 mb-2 block">{t.secondaryColor}</Label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={preferences.secondaryColor || '#0ff'}
                onChange={(e) => onPreferenceChange('secondaryColor', e.target.value)}
                className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={preferences.secondaryColor || '#0ff'}
                onChange={(e) => onPreferenceChange('secondaryColor', e.target.value)}
                className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                placeholder="#0ff"
              />
            </div>
          </div>

          <div>
            <Label className="text-white/80 mb-2 block">{t.textColor}</Label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={preferences.textColor || '#ffffff'}
                onChange={(e) => onPreferenceChange('textColor', e.target.value)}
                className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={preferences.textColor || '#ffffff'}
                onChange={(e) => onPreferenceChange('textColor', e.target.value)}
                className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-white/70" />
            <Label className="text-white/90">Text Gradient</Label>
          </div>
          <Switch
            checked={preferences.useTextGradient || false}
            onCheckedChange={(checked) => onPreferenceChange('useTextGradient', checked)}
          />
        </div>

        {preferences.useTextGradient && (
          <div className="space-y-4 ml-7">
            <div>
              <Label className="text-white/80 mb-2 block">Gradient Start</Label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={preferences.textGradientStart || '#00ffff'}
                  onChange={(e) => onPreferenceChange('textGradientStart', e.target.value)}
                  className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={preferences.textGradientStart || '#00ffff'}
                  onChange={(e) => onPreferenceChange('textGradientStart', e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                />
              </div>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Gradient End</Label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={preferences.textGradientEnd || '#0ff'}
                  onChange={(e) => onPreferenceChange('textGradientEnd', e.target.value)}
                  className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={preferences.textGradientEnd || '#0ff'}
                  onChange={(e) => onPreferenceChange('textGradientEnd', e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                />
              </div>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Direction</Label>
              <Select 
                value={preferences.textGradientDirection || 'to right'} 
                onValueChange={(value) => onPreferenceChange('textGradientDirection', value)}
              >
                <SelectTrigger className="bg-white/5 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/20">
                  <SelectItem value="to right" className="text-white hover:bg-white/10">Horizontal →</SelectItem>
                  <SelectItem value="to bottom" className="text-white hover:bg-white/10">Vertical ↓</SelectItem>
                  <SelectItem value="to bottom right" className="text-white hover:bg-white/10">Diagonal ↘</SelectItem>
                  <SelectItem value="to top right" className="text-white hover:bg-white/10">Diagonal ↗</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Opacity: {preferences.textGradientOpacity || 100}%</Label>
              <Slider
                value={[preferences.textGradientOpacity || 100]}
                onValueChange={(val) => onPreferenceChange('textGradientOpacity', val[0])}
                max={100}
                step={1}
                className="slider"
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-white/70" />
            <Label className="text-white/90">Background Gradient</Label>
          </div>
          <Switch
            checked={preferences.useBackgroundGradient !== false}
            onCheckedChange={(checked) => onPreferenceChange('useBackgroundGradient', checked)}
          />
        </div>

        {preferences.useBackgroundGradient !== false && (
          <div className="space-y-4 ml-7">
            <div>
              <Label className="text-white/80 mb-2 block">Gradient Start</Label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={preferences.backgroundGradientStart || '#0f1724'}
                  onChange={(e) => onPreferenceChange('backgroundGradientStart', e.target.value)}
                  className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={preferences.backgroundGradientStart || '#0f1724'}
                  onChange={(e) => onPreferenceChange('backgroundGradientStart', e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                />
              </div>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Gradient Middle</Label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={preferences.backgroundGradientMiddle || '#1a2332'}
                  onChange={(e) => onPreferenceChange('backgroundGradientMiddle', e.target.value)}
                  className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={preferences.backgroundGradientMiddle || '#1a2332'}
                  onChange={(e) => onPreferenceChange('backgroundGradientMiddle', e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                />
              </div>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Gradient End</Label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={preferences.backgroundGradientEnd || '#0f1724'}
                  onChange={(e) => onPreferenceChange('backgroundGradientEnd', e.target.value)}
                  className="w-20 h-10 rounded border border-white/20 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={preferences.backgroundGradientEnd || '#0f1724'}
                  onChange={(e) => onPreferenceChange('backgroundGradientEnd', e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded text-white text-sm"
                />
              </div>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Direction</Label>
              <Select 
                value={preferences.backgroundGradientDirection || 'to bottom right'} 
                onValueChange={(value) => onPreferenceChange('backgroundGradientDirection', value)}
              >
                <SelectTrigger className="bg-white/5 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/20">
                  <SelectItem value="to bottom right" className="text-white hover:bg-white/10">Diagonal ↘</SelectItem>
                  <SelectItem value="to bottom" className="text-white hover:bg-white/10">Vertical ↓</SelectItem>
                  <SelectItem value="to right" className="text-white hover:bg-white/10">Horizontal →</SelectItem>
                  <SelectItem value="to top right" className="text-white hover:bg-white/10">Diagonal ↗</SelectItem>
                  <SelectItem value="radial" className="text-white hover:bg-white/10">Radial ◉</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-white/80 mb-2 block">Opacity: {preferences.backgroundGradientOpacity || 100}%</Label>
              <Slider
                value={[preferences.backgroundGradientOpacity || 100]}
                onValueChange={(val) => onPreferenceChange('backgroundGradientOpacity', val[0])}
                max={100}
                step={1}
                className="slider"
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-white/70" />
            <Label className="text-white/90">Animated Background</Label>
          </div>
          <Switch
            checked={preferences.animatedBackground || false}
            onCheckedChange={(checked) => onPreferenceChange('animatedBackground', checked)}
          />
        </div>
        <p className="text-white/60 text-sm ml-7">Add subtle movement to the background</p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-white/70" />
            <Label className="text-white/90">Liquid Glass Effect</Label>
          </div>
          <Switch
            checked={preferences.liquidGlass !== false}
            onCheckedChange={(checked) => onPreferenceChange('liquidGlass', checked)}
          />
        </div>
        <p className="text-white/60 text-sm ml-7">Apply frosted glass blur to UI elements</p>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Type className="w-5 h-5 text-white/70" />
          <Label className="text-white/90">{t.fontFamily}</Label>
        </div>
        <Select 
          value={preferences.fontFamily || 'inter'} 
          onValueChange={(value) => onPreferenceChange('fontFamily', value)}
        >
          <SelectTrigger className="bg-white/5 border-white/20 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-900 border-white/20">
            {Object.entries(fontFamilies).map(([key, font]) => (
              <SelectItem 
                key={key} 
                value={key}
                className="text-white hover:bg-white/10"
                style={{ fontFamily: font.family }}
              >
                {font.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-white/90 mb-3 block">{t.fontSize}</Label>
        <RadioGroup 
          value={preferences.fontSize} 
          onValueChange={(value) => onPreferenceChange('fontSize', value)}
        >
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="small" id="size-small" />
            <Label htmlFor="size-small" className="text-white/80 cursor-pointer flex-1">
              {t.small}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="medium" id="size-medium" />
            <Label htmlFor="size-medium" className="text-white/80 cursor-pointer flex-1">
              {t.medium}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="large" id="size-large" />
            <Label htmlFor="size-large" className="text-white/80 cursor-pointer flex-1">
              {t.large}
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <Label className="text-white/90 mb-3 block">{t.layoutDensity}</Label>
        <RadioGroup 
          value={preferences.layoutDensity} 
          onValueChange={(value) => onPreferenceChange('layoutDensity', value)}
        >
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="compact" id="density-compact" />
            <Label htmlFor="density-compact" className="text-white/80 cursor-pointer flex-1">
              {t.compact}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="comfortable" id="density-comfortable" />
            <Label htmlFor="density-comfortable" className="text-white/80 cursor-pointer flex-1">
              {t.comfortable}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="spacious" id="density-spacious" />
            <Label htmlFor="density-spacious" className="text-white/80 cursor-pointer flex-1">
              {t.spacious}
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <Label className="text-white/90 mb-3 block">{t.animationIntensity}</Label>
        <RadioGroup 
          value={preferences.animationIntensity} 
          onValueChange={(value) => onPreferenceChange('animationIntensity', value)}
        >
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="off" id="anim-off" />
            <Label htmlFor="anim-off" className="text-white/80 cursor-pointer flex-1">
              {t.off}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="subtle" id="anim-subtle" />
            <Label htmlFor="anim-subtle" className="text-white/80 cursor-pointer flex-1">
              {t.subtle}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="normal" id="anim-normal" />
            <Label htmlFor="anim-normal" className="text-white/80 cursor-pointer flex-1">
              {t.normal}
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-2 rounded hover:bg-white/5">
            <RadioGroupItem value="intense" id="anim-intense" />
            <Label htmlFor="anim-intense" className="text-white/80 cursor-pointer flex-1">
              {t.intense}
            </Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}

export { fontFamilies };