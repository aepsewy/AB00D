import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save, Palette, Languages, Settings as SettingsIcon } from "lucide-react";
import { motion } from "framer-motion";
import AppearanceSettings from "./AppearanceSettings";
import LanguageSelector from "./LanguageSelector";
import { translations } from "./translations";

export default function SettingsPanel({ settings, onSettingsChange, onClose, voices, preferences, onPreferenceChange, onSavePreferences, language }) {
    const [activeTab, setActiveTab] = useState('ai');
    const t = translations[language] || translations.en;

    const handleSliderChange = (key, value) => {
        onSettingsChange(prev => ({ ...prev, [key]: value[0] }));
    };
    
    const handleSelectChange = (key, value) => {
        onSettingsChange(prev => ({ ...prev, [key]: value }));
    };

    const handleSwitchChange = (key, checked) => {
        onSettingsChange(prev => ({ ...prev, [key]: checked }));
    };

    const tabs = [
        { id: 'ai', label: t.aiSettings, icon: SettingsIcon },
        { id: 'appearance', label: t.appearance, icon: Palette },
        { id: 'language', label: t.language, icon: Languages },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
                style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <h2 
                        className={`text-2xl font-bold ${preferences?.useTextGradient ? 'gradient-text' : ''}`}
                        style={!preferences?.useTextGradient ? { color: 'var(--color-primary)' } : {}}
                    >
                        {t.settings}
                    </h2>
                    <div className="flex gap-2">
                        <Button 
                            onClick={onSavePreferences}
                            size="sm"
                            style={{
                                backgroundColor: 'var(--color-primary)',
                                color: '#000'
                            }}
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {t.save}
                        </Button>
                        <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-white/10">
                            <X className="w-6 h-6" style={{ color: 'var(--color-text-secondary)' }} />
                        </Button>
                    </div>
                </div>

                <div className="flex border-b border-white/10">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 transition-all ${
                                activeTab === tab.id
                                    ? 'border-b-2 text-white'
                                    : 'text-white/50 hover:text-white/70'
                            }`}
                            style={{
                                borderColor: activeTab === tab.id ? 'var(--color-primary)' : 'transparent'
                            }}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'ai' && (
                        <div className="space-y-6">
                            <div>
                                <Label className="text-white/90 mb-3 block">AI Model</Label>
                                <Select value={preferences?.aiModel || 'deepseek-chat'} onValueChange={(value) => onPreferenceChange('aiModel', value)}>
                                    <SelectTrigger className="bg-gray-800/50 border-white/20 text-white">
                                        <SelectValue placeholder="Select AI Model" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="k2-think">K2-Think-SFT</SelectItem>
                                        <SelectItem value="deepseek-chat">DeepSeek R1</SelectItem>
                                        <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                                        <SelectItem value="gpt-4o-mini">GPT-4o Mini</SelectItem>
                                        <SelectItem value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet</SelectItem>
                                        <SelectItem value="gemini-2.0-flash-exp">Gemini 2.0 Flash</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label className="text-white/90 mb-3 block">{t.consciousness}</Label>
                                <Slider
                                    value={[settings.consciousness]}
                                    onValueChange={(val) => handleSliderChange('consciousness', val)}
                                    max={100}
                                    step={1}
                                    className="slider"
                                />
                                <p className="text-white/60 text-sm mt-2">{settings.consciousness}%</p>
                            </div>

                            <div>
                                <Label className="text-white/90 mb-3 block">{t.intelligence}</Label>
                                <Slider
                                    value={[settings.intelligence]}
                                    onValueChange={(val) => handleSliderChange('intelligence', val)}
                                    max={100}
                                    step={1}
                                    className="slider"
                                />
                                <p className="text-white/60 text-sm mt-2">{settings.intelligence}%</p>
                            </div>

                            <div>
                                <Label className="text-white/90 mb-3 block">{t.voice}</Label>
                                <Select value={settings.voice || ''} onValueChange={(value) => handleSelectChange('voice', value)}>
                                    <SelectTrigger className="bg-gray-800/50 border-white/20 text-white">
                                        <SelectValue placeholder={t.voice} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {voices.map(voice => (
                                            <SelectItem key={voice.name} value={voice.name}>
                                                {voice.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label className="text-white/90 mb-3 block">{t.answerLength}</Label>
                                <Slider
                                    value={[settings.answerLength]}
                                    onValueChange={(val) => handleSliderChange('answerLength', val)}
                                    max={100}
                                    step={1}
                                    className="slider"
                                />
                                <p className="text-white/60 text-sm mt-2">{settings.answerLength}%</p>
                            </div>

                            <div>
                                <Label className="text-white/90 mb-3 block">{t.voiceSpeed}</Label>
                                <Slider
                                    value={[settings.voiceSpeed]}
                                    onValueChange={(val) => handleSliderChange('voiceSpeed', val)}
                                    max={100}
                                    step={1}
                                    className="slider"
                                />
                                <p className="text-white/60 text-sm mt-2">{settings.voiceSpeed}%</p>
                            </div>

                            <div>
                                <Label className="text-white/90 mb-3 block">{t.voicePitch}</Label>
                                <Slider
                                    value={[settings.voicePitch]}
                                    onValueChange={(val) => handleSliderChange('voicePitch', val)}
                                    max={100}
                                    step={1}
                                    className="slider"
                                />
                                <p className="text-white/60 text-sm mt-2">{settings.voicePitch}%</p>
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                                <Label className="text-white/90">{t.autoSpeak}</Label>
                                <Switch
                                    checked={settings.autoSpeak}
                                    onCheckedChange={(checked) => handleSwitchChange('autoSpeak', checked)}
                                />
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                                <Label className="text-white/90">{t.unrestrictedMode}</Label>
                                <Switch
                                    checked={settings.unrestrictedMode}
                                    onCheckedChange={(checked) => handleSwitchChange('unrestrictedMode', checked)}
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'appearance' && (
                        <AppearanceSettings 
                            preferences={preferences}
                            onPreferenceChange={onPreferenceChange}
                            language={language}
                        />
                    )}

                    {activeTab === 'language' && (
                        <LanguageSelector
                            selectedLanguage={language}
                            onLanguageChange={(langCode, voiceLang) => {
                                onPreferenceChange('language', langCode);
                            }}
                        />
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}