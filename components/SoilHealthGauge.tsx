import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface SoilHealthGaugeProps {
  score: number;
}

const SoilHealthGauge: React.FC<SoilHealthGaugeProps> = ({ score }) => {
  const data = [{ name: 'Score', value: score }];
  
  const getColor = (value: number) => {
    if (value < 40) return '#ef4444'; // red
    if (value < 70) return '#f59e0b'; // amber
    return '#22c55e'; // green
  };

  const color = getColor(score);

  return (
    <div style={{ width: '100%', height: 200 }}>
      <ResponsiveContainer>
        <RadialBarChart
          innerRadius="70%"
          outerRadius="90%"
          data={data}
          startAngle={180}
          endAngle={0}
          barSize={20}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background
            dataKey="value"
            angleAxisId={0}
            fill={color}
            cornerRadius={10}
          />
          <text
            x="50%"
            y="65%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-4xl font-bold"
            fill={color}
          >
            {score}
          </text>
          <text
            x="50%"
            y="80%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-sm font-medium text-gray-500"
          >
            out of 100
          </text>
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SoilHealthGauge;
