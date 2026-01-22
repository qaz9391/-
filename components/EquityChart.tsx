
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


interface EquityChartProps {
  data?: any[];
}

const EquityChart: React.FC<EquityChartProps> = ({ data = [] }) => {
  // Use default data if empty for demo purposes, or handle empty state
  const displayData = data.length > 0 ? data : [
    { name: 'Start', value: 0 },
    { name: 'Now', value: 0 }
  ];
  // We use CSS variables so Recharts needs them as strings or we use Tailwind classes
  // Using a local constant for Recharts stroke which will update via CSS variable reference
  const primaryColor = 'var(--primary-color)';

  return (
    <div className="w-full h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={displayData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff08" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#475569', fontSize: 10, fontWeight: 600 }}
            interval="preserveStartEnd"
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#475569', fontSize: 10, fontWeight: 600 }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: '#1E2923', border: '1px solid #2A3C32', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            itemStyle={{ color: 'var(--primary-color)', fontSize: '12px', fontWeight: 'bold' }}
            labelStyle={{ color: '#ffffff', fontSize: '10px', marginBottom: '4px', opacity: 0.6 }}
            cursor={{ stroke: 'var(--primary-color)', strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="var(--primary-color)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorValue)"
            className="chart-glow"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EquityChart;
