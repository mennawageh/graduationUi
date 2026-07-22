import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface MetricData {
  name: string;
  value: number;
}

interface MetricCardProps {
  title: string;
  description: string;
  mainValue: string;
  mainUnit?: string;
  comparison: {
    value: string;
    label: string;
    isPositive: boolean;
  };
  chartData: MetricData[];
  details?: {
    label: string;
    value: string;
  }[];
}

const CustomTooltip: React.FC<any> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-2 shadow-lg">
        <p className="text-xs text-slate-300">
          {payload[0].payload.name}: <span className="text-green-400 font-semibold">{payload[0].value}%</span>
        </p>
      </div>
    );
  }
  return null;
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  description,
  mainValue,
  mainUnit = '%',
  comparison,
  chartData,
  details = [],
}) => {
  return (
    <div className="w-full bg-bg-card p-6 rounded-2xl mt-6 ">
 
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white mb-1">
          {title}
        </h3>
        <p className="text-xs text-secondary">
          {description}
        </p>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-4xl font-bold text-white">
            {mainValue}
          </span>
          <span className="text-lg text-secondary">
            {mainUnit}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${comparison.isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {comparison.isPositive ? '↓' : '↑'} {comparison.value}
          </span>
          <span className="text-xs text-secondary">
            {comparison.label}
          </span>
        </div>
      </div>

    
      <div className="w-full h-40 mb-6 rounded-lg p-4 border border-slate-700/30">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(148, 163, 184, 0.1)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={false}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={false}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#10B981"
              strokeWidth={5}
              dot={false}
              isAnimationActive={true}
              animationDuration={800}
              animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Details Section */}
      {details.length > 0 && (
        <div className="space-y-2 pt-4 border-t border-slate-700/30">
          {details.map((detail, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-xs text-slate-400">
                {detail.label}
              </span>
              <span className="text-sm text-slate-200 font-medium">
                {detail.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MetricCard;
