import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { HistoricalDataPoint } from '../types';

interface Props {
  data: HistoricalDataPoint[];
  isLoading: boolean;
  from: string;
  to: string;
}

const HistoryChart: React.FC<Props> = ({ data, isLoading, from, to }) => {
  if (isLoading) {
    return (
      <div className="h-64 w-full bg-slate-50 rounded-xl flex items-center justify-center animate-pulse">
        <span className="text-slate-400 font-medium">Ładowanie wykresu...</span>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">Trend (Ostatnie 7 dni)</h3>
        <span className="text-xs font-medium px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md">
          {from}/{to}
        </span>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => {
                 const d = new Date(val);
                 return `${d.getDate()}/${d.getMonth() + 1}`;
              }}
              dy={10}
            />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              labelStyle={{ color: '#64748b', marginBottom: '0.25rem' }}
              itemStyle={{ color: '#4f46e5', fontWeight: 600 }}
              formatter={(value: number) => [value.toFixed(4), 'Kurs']}
            />
            <Area
              type="monotone"
              dataKey="rate"
              stroke="#6366f1"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorRate)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HistoryChart;
