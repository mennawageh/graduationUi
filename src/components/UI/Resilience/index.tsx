import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface DepartmentData {
  name: string;
  resilience: number;
  color: string;
}

const data: DepartmentData[] = [
  { name: 'Cum', resilience: 90, color: '#D00416' }, 
  { name: 'Fin', resilience: 75, color: '#FB3748' }, 
  { name: 'HR', resilience: 68, color: '#C87700' }, 
  { name: 'IT', resilience: 62, color: '#FFDB43' }, 
  { name: 'Leg', resilience: 58, color: '#FCD34D' }, 
];

const CustomTooltip: React.FC<any> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
        <p className="text-sm font-semibold text-white">
          Department: {data.name}
        </p>
        <p className="text-sm text-slate-300">
          Resilience Score: {data.resilience.toFixed(1)}x
        </p>
        <p className="text-xs text-slate-400 mt-1">
          Success Rate: 92%
        </p>
      </div>
    );
  }
  return null;
};

export const ResilienceChart: React.FC = () => {
  return (
    <div className="w-full h-full bg-bg-card p-8 pb-2 rounded-xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Resilience by Department
        </h2>
        <p className="text-sm text-slate-400">
        Compare security strength across organizational units
        </p>
      </div>

      <div className="w-3/4 h-86">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(148, 163, 184, 0.1)"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              tick={{ fill: '#94A3B8', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148, 163, 184, 0.2)' }}
              tickLine={{ stroke: 'rgba(148, 163, 184, 0.2)' }}
            />
            <YAxis
              tick={{ fill: '#94A3B8', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148, 163, 184, 0.2)' }}
              tickLine={{ stroke: 'rgba(148, 163, 184, 0.2)' }}
              label={{
                value: 'Simulation Attempts',
                angle: -90,
                position: 'insideLeft',
                fill: '#94A3B8',
                offset: 10,
              }}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />

            <Bar
              dataKey="resilience"
              radius={[8, 8, 0, 0]}
              isAnimationActive={true}
              animationDuration={800}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

     
    </div>
  );
};

export default ResilienceChart;
