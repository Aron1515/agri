import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { PredictiveDataPoint } from '../types';

interface PredictiveChartProps {
  data: PredictiveDataPoint[];
}

const PredictiveChart: React.FC<PredictiveChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0"/>
          <XAxis dataKey="month" tick={{ fontSize: 12 }}/>
          <YAxis tick={{ fontSize: 12 }} label={{ value: 'Yield (tons/acre)', angle: -90, position: 'insideLeft', offset: 10, style: { fontSize: 12, fill: '#6b7280' } }} />
          <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: '0.5rem', fontSize: '0.875rem' }}/>
          <Legend wrapperStyle={{ fontSize: '0.875rem' }}/>
          <Line
            type="monotone"
            dataKey="lastYearYield"
            name="Last Year"
            stroke="#9ca3af"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="predictedYield"
            name="Predicted"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictiveChart;
