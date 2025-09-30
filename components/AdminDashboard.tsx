import React, { useState, useCallback } from 'react';
import { RegionalRisk, PredictiveDataPoint } from '../types';
import { generateRegionalAnalysis } from '../services/geminiService';
import DashboardCard from './DashboardCard';
import RiskMap from './RiskMap';
import PredictiveChart from './PredictiveChart';
import { Map, TrendingUp, Bot } from 'lucide-react';


const mockRegionalRiskData: RegionalRisk[] = [
  { region: 'North Valley', pestRisk: 0.8, diseaseRisk: 0.6, droughtRisk: 0.3 },
  { region: 'East Plains', pestRisk: 0.4, diseaseRisk: 0.5, droughtRisk: 0.7 },
  { region: 'South Delta', pestRisk: 0.6, diseaseRisk: 0.7, droughtRisk: 0.4 },
  { region: 'West Highlands', pestRisk: 0.2, diseaseRisk: 0.3, droughtRisk: 0.2 },
];

const mockPredictiveData: PredictiveDataPoint[] = [
  { month: 'Apr', lastYearYield: 4.0, predictedYield: 4.2 },
  { month: 'May', lastYearYield: 4.5, predictedYield: 4.6 },
  { month: 'Jun', lastYearYield: 4.2, predictedYield: 4.4 },
  { month: 'Jul', lastYearYield: 5.1, predictedYield: 5.3 },
  { month: 'Aug', lastYearYield: 4.9, predictedYield: 5.0 },
  { month: 'Sep', lastYearYield: 4.6, predictedYield: 4.8 },
];

const AdminDashboard: React.FC = () => {
  const [regionalRiskData] = useState<RegionalRisk[]>(mockRegionalRiskData);
  const [predictiveData] = useState<PredictiveDataPoint[]>(mockPredictiveData);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState<boolean>(false);

  const fetchAiAnalysis = useCallback(async () => {
    setIsLoadingAnalysis(true);
    setAiAnalysis('');
    const analysis = await generateRegionalAnalysis(regionalRiskData);
    setAiAnalysis(analysis);
    setIsLoadingAnalysis(false);
  }, [regionalRiskData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <DashboardCard title="Regional Risk Overview" icon={<Map size={24} />}>
        <RiskMap data={regionalRiskData} />
      </DashboardCard>
      <DashboardCard title="Predictive Analytics: Regional Yield" icon={<TrendingUp size={24} />}>
        <PredictiveChart data={predictiveData} />
      </DashboardCard>
      <div className="lg:col-span-2">
         <DashboardCard title="AI Policy & Risk Summary" icon={<Bot size={24} />}>
            <div className="flex flex-col gap-4">
                {isLoadingAnalysis && <div className="text-center text-gray-500">Generating analysis...</div>}
                {aiAnalysis && <p className="text-gray-700 bg-emerald-50 p-4 rounded-lg border border-emerald-200">{aiAnalysis}</p>}
                <button 
                    onClick={fetchAiAnalysis} 
                    disabled={isLoadingAnalysis}
                    className="w-full bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors disabled:bg-gray-400 flex items-center justify-center gap-2">
                    <Bot size={18}/> Generate AI Analysis for FPOs
                </button>
            </div>
        </DashboardCard>
      </div>
    </div>
  );
};

// Dummy lucide-react icons
const createIcon = (name: string) => ({ size, className = '' }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${className} lucide lucide-${name.toLowerCase()}`}>
    {name === 'Map' && <><path d="M14.106 5.553a2 2 0 0 0-1.788 0l-5.334 2.667a2 2 0 0 0-1.11 1.79V17.5a2 2 0 0 0 .99 1.788l5.333 2.667a2 2 0 0 0 1.789 0l5.333-2.667a2 2 0 0 0 .99-1.788V9.99a2 2 0 0 0-1.11-1.79l-5.333-2.667Z" /><path d="m5.88 9.22 12.24 6.12" /><path d="M12 22V12" /></>}
    {name === 'TrendingUp' && <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>}
    {name === 'Bot' && <><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></>}
  </svg>
);
const Map = createIcon('Map');
const TrendingUp = createIcon('TrendingUp');
const Bot = createIcon('Bot');

export default AdminDashboard;
