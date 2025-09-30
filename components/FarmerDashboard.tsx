import React, { useState, useEffect, useCallback } from 'react';
import { SoilData, Alert, CropHealthGrid } from '../types';
import { generateCropAdvice, translateAlerts } from '../services/geminiService';
import DashboardCard from './DashboardCard';
import SoilHealthGauge from './SoilHealthGauge';
import CropHealthMap from './CropHealthMap';
import Alerts from './Alerts';
import { Bot, Languages, Droplets, Wheat, FlaskConical, AlertTriangle } from 'lucide-react';

// Mock Data Generation
const generateMockSoilData = (): SoilData => ({
  score: Math.floor(Math.random() * 30) + 65,
  moisture: Math.floor(Math.random() * 20) + 30,
  ph: Math.round((Math.random() * 1 + 6) * 10) / 10,
  nitrogen: Math.floor(Math.random() * 50) + 120,
  phosphorus: Math.floor(Math.random() * 20) + 40,
  potassium: Math.floor(Math.random() * 30) + 150,
});

const generateMockCropHealthGrid = (): CropHealthGrid => {
  return Array.from({ length: 12 }, (_, r) =>
    Array.from({ length: 18 }, (_, c) => ({
      id: `cell-${r}-${c}`,
      health: Math.random() > 0.15 ? Math.random() * 0.3 + 0.7 : Math.random() * 0.4,
    }))
  );
};

const initialAlerts: Alert[] = [
  { id: '1', type: 'warning', title: 'Pest Alert', message: 'Low risk of Aphid infestation detected in Sector B. Recommend monitoring.', originalMessage: 'Low risk of Aphid infestation detected in Sector B. Recommend monitoring.' },
  { id: '2', type: 'info', title: 'Weather Forecast', message: 'Light rain expected tomorrow morning. Irrigation can be reduced by 20%.', originalMessage: 'Light rain expected tomorrow morning. Irrigation can be reduced by 20%.' },
  { id: '3', type: 'critical', title: 'Nutrient Deficiency', message: 'Critical Nitrogen deficiency detected in Sector D. Immediate action required.', originalMessage: 'Critical Nitrogen deficiency detected in Sector D. Immediate action required.' },
];

const languages = ['English', 'Spanish', 'Hindi', 'Swahili'];

const FarmerDashboard: React.FC = () => {
  const [soilData, setSoilData] = useState<SoilData>(generateMockSoilData());
  const [cropHealthData, setCropHealthData] = useState<CropHealthGrid>(generateMockCropHealthGrid());
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [language, setLanguage] = useState<string>('English');
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState<boolean>(false);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);

  const fetchAiAdvice = useCallback(async () => {
    setIsLoadingAdvice(true);
    setAiAdvice('');
    const advice = await generateCropAdvice(soilData);
    setAiAdvice(advice);
    setIsLoadingAdvice(false);
  }, [soilData]);

  const handleLanguageChange = useCallback(async (lang: string) => {
    setLanguage(lang);
    if (lang === 'English') {
        const resetAlerts = alerts.map(a => ({...a, message: a.originalMessage}));
        setAlerts(resetAlerts);
        return;
    }
    setIsTranslating(true);
    const translatedMessages = await translateAlerts(initialAlerts, lang);
    const updatedAlerts = alerts.map((alert, index) => ({
        ...alert,
        message: translatedMessages[index] || alert.originalMessage
    }));
    setAlerts(updatedAlerts);
    setIsTranslating(false);
  }, [alerts]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        <DashboardCard title="Soil Health Score" icon={<Wheat size={24} />}>
          <SoilHealthGauge score={soilData.score} />
        </DashboardCard>
        <DashboardCard title="Key Soil Metrics" icon={<FlaskConical size={24} />}>
            <ul className="space-y-3 text-gray-600">
                <li className="flex justify-between items-center"><span><Droplets size={16} className="inline mr-2 text-blue-500"/>Moisture</span> <span className="font-semibold">{soilData.moisture}%</span></li>
                <li className="flex justify-between items-center"><span>pH Level</span> <span className="font-semibold">{soilData.ph}</span></li>
                <li className="flex justify-between items-center"><span>Nitrogen (N)</span> <span className="font-semibold">{soilData.nitrogen} ppm</span></li>
                <li className="flex justify-between items-center"><span>Phosphorus (P)</span> <span className="font-semibold">{soilData.phosphorus} ppm</span></li>
                <li className="flex justify-between items-center"><span>Potassium (K)</span> <span className="font-semibold">{soilData.potassium} ppm</span></li>
            </ul>
        </DashboardCard>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <DashboardCard title="Crop Health Field Map" icon={<img src="https://picsum.photos/seed/map-icon/24/24" className="rounded-full" alt="map-icon"/>}>
          <CropHealthMap data={cropHealthData} />
        </DashboardCard>
        <DashboardCard title="AI Crop Advisor" icon={<Bot size={24} />}>
            <div className="flex flex-col gap-4">
                {isLoadingAdvice && <div className="text-center text-gray-500">Generating advice...</div>}
                {aiAdvice && <p className="text-gray-700 bg-emerald-50 p-4 rounded-lg border border-emerald-200">{aiAdvice}</p>}
                <button 
                    onClick={fetchAiAdvice} 
                    disabled={isLoadingAdvice}
                    className="w-full bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors disabled:bg-gray-400 flex items-center justify-center gap-2">
                    <Bot size={18}/> Get AI-Powered Advice
                </button>
            </div>
        </DashboardCard>
        <DashboardCard title="Alerts & Notifications" icon={<AlertTriangle size={24} />}>
            <div className="flex justify-end mb-4 items-center gap-2">
                <Languages size={20} className="text-gray-500"/>
                <select 
                    value={language} 
                    onChange={(e) => handleLanguageChange(e.target.value)}
                    className="border-gray-300 rounded-md shadow-sm focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                    disabled={isTranslating}
                >
                    {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
                </select>
            </div>
            {isTranslating ? <div className="text-center text-gray-500">Translating...</div> : <Alerts alerts={alerts} />}
        </DashboardCard>
      </div>
    </div>
  );
};

// Dummy lucide-react icons
const createIcon = (name: string) => ({ size, className = '' }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${className} lucide lucide-${name.toLowerCase()}`}>
    {name === 'Bot' && <><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></>}
    {name === 'Languages' && <><path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" /></>}
    {name === 'Droplets' && <><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.7-3.02C8.13 8.5 7 7.5 7 7c0-.55.45-1 1-1s1 .45 1 1c0 .55.45 1 1 1s1-.45 1-1c0-1.66-1.34-3-3-3S4 5.34 4 7c0 .5.13 1.5 1.3 2.23-.93.55-1.3 1.3-1.3 2.02 0 2.22 1.8 4.05 4 4.05Z" /><path d="M12.56 10.78c.02-.01.05-.02.07-.03.02-.01.05-.02.07-.03.5-.28.98-.61 1.4-1a3.3 3.3 0 0 0-3.41-5.52 3.3 3.3 0 0 0-3.41 5.52c.42.42.9.75 1.4 1.03.02.01.05.02.07.03.02.01.05.02.07.03" /></>}
    {name === 'Wheat' && <><path d="M2 22 16 8" /><path d="M3.5 16.5c-1-2.5.5-5.5 3.5-7" /><path d="M18 22 8 12" /><path d="M17.5 14c2-2.5 2.5-6.5 1-8" /><path d="M22 2 16 8" /><path d="m15.5 5.5 3-3" /><path d="M2 16h6" /><path d="M8 8h6" /></>}
    {name === 'FlaskConical' && <><path d="M10.2 2.2c.2-.2.5-.3.8-.3s.6.1.8.3l6 6c.2.2.3.5.3.8s-.1.6-.3.8l-6 6c-.2.2-.5.3-.8.3s-.6-.1-.8-.3l-6-6c-.2-.2-.3-.5-.3-.8s.1-.6.3-.8l6-6Z" /><path d="m10 16 4-4" /><path d="M10.2 2.2 14 6" /><path d="m14 18-3.8-3.8" /></>}
    {name === 'AlertTriangle' && <><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></>}
  </svg>
);
const Bot = createIcon('Bot');
const Languages = createIcon('Languages');
const Droplets = createIcon('Droplets');
const Wheat = createIcon('Wheat');
const FlaskConical = createIcon('FlaskConical');
const AlertTriangle = createIcon('AlertTriangle');

export default FarmerDashboard;
