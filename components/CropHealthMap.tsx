import React from 'react';
import { CropHealthGrid } from '../types';

interface CropHealthMapProps {
  data: CropHealthGrid;
}

const CropHealthMap: React.FC<CropHealthMapProps> = ({ data }) => {
  const getHealthColor = (health: number): string => {
    if (health < 0.3) return 'bg-red-500';
    if (health < 0.6) return 'bg-yellow-400';
    if (health < 0.8) return 'bg-lime-500';
    return 'bg-green-600';
  };
  
  const Legend = () => (
    <div className="flex items-center justify-end space-x-4 mt-3 text-xs text-gray-600">
      <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-red-500 mr-1.5"></div>Poor</div>
      <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-yellow-400 mr-1.5"></div>Moderate</div>
      <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-lime-500 mr-1.5"></div>Good</div>
      <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-600 mr-1.5"></div>Excellent</div>
    </div>
  );

  return (
    <div>
        <div 
          className="grid gap-0.5" 
          style={{ gridTemplateColumns: `repeat(${data[0]?.length || 1}, minmax(0, 1fr))` }}
        >
        {data.flat().map((cell) => (
            <div key={cell.id} className="w-full aspect-square" title={`Health: ${(cell.health * 100).toFixed(0)}%`}>
            <div className={`w-full h-full rounded-sm ${getHealthColor(cell.health)}`}></div>
            </div>
        ))}
        </div>
        <Legend />
    </div>
  );
};

export default CropHealthMap;
