import React from 'react';
import { RegionalRisk } from '../types';

interface RiskMapProps {
  data: RegionalRisk[];
}

const RiskBar = ({ label, value }: { label: string, value: number }) => {
    const getColor = (v: number) => {
        if (v < 0.4) return 'bg-green-500';
        if (v < 0.7) return 'bg-yellow-400';
        return 'bg-red-500';
    }
    return (
        <div className="flex items-center text-xs">
            <span className="w-20 capitalize text-gray-600">{label}</span>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                    className={`${getColor(value)} h-2.5 rounded-full`} 
                    style={{ width: `${value * 100}%` }}
                ></div>
            </div>
        </div>
    )
}

const RiskMap: React.FC<RiskMapProps> = ({ data }) => {
  return (
    <div className="space-y-4">
      {data.map((regionData) => (
        <div key={regionData.region} className="p-4 bg-slate-50 rounded-lg border">
          <h4 className="font-semibold text-gray-800 mb-2">{regionData.region}</h4>
          <div className="space-y-2">
            <RiskBar label="Pest Risk" value={regionData.pestRisk} />
            <RiskBar label="Disease Risk" value={regionData.diseaseRisk} />
            <RiskBar label="Drought Risk" value={regionData.droughtRisk} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default RiskMap;
