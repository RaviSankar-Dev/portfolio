import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { SectorSummary } from '../types/portfolio';
import { formatCurrency } from '../utils/formatters';

interface SectorChartProps {
  sectorSummaries: SectorSummary[];
}
// 🌿 Premium Yellow-Green Palette
const COLORS = [
  '#FACC15', // Bright Yellow
  '#D9F99D', // Light Lime
  '#4ADE80', // Soft Green
  '#16A34A', // Rich Green
  '#65A30D', // Olive Green
  '#FDE047', // Golden Yellow
  '#A3E635', // Lime Green
  '#22C55E', // Emerald
];


export const SectorChart: React.FC<SectorChartProps> = ({ sectorSummaries }) => {
  // Fallback for empty data
  if (!sectorSummaries.length) {
    return (
      <div className="p-6 text-center text-gray-500 dark:text-gray-300 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 shadow-lg">
        📭 No sector data available
      </div>
    );
  }

  const chartData = sectorSummaries.map((sector, index) => ({
    name: sector.sector,
    value: sector.totalPresentValue,
    investment: sector.totalInvestment,
    gainLoss: sector.totalGainLoss,
    color: COLORS[index % COLORS.length],
    index,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 dark:text-gray-200 p-4 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700">
          <p className="font-semibold">{data.name} Sector</p>
          <p className="text-sm">
            Present Value: <span className="font-medium">{formatCurrency(data.value)}</span>
          </p>
          <p className="text-sm">
            Investment: <span className="font-medium">{formatCurrency(data.investment)}</span>
          </p>
          <p
            className={`text-sm font-semibold ${
              data.gainLoss >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}
          >
            Gain/Loss: {data.gainLoss >= 0 ? '+' : ''}
            {formatCurrency(data.gainLoss)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-5 tracking-tight">
        📊 Sector Allocation
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {/* Gradient fills */}
            <defs>
              {chartData.map((entry) => (
                <linearGradient
                  key={`grad-${entry.index}`}
                  id={`grad-${entry.index}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor={entry.color} stopOpacity={0.7} />
                  <stop offset="100%" stopColor={entry.color} stopOpacity={1} />
                </linearGradient>
              ))}
            </defs>

            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={50}
              paddingAngle={4}
              cornerRadius={6}
              dataKey="value"
              isAnimationActive={true}
              animationDuration={1200}
              animationEasing="ease-out"
              label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={`url(#grad-${entry.index})`} />
              ))}
            </Pie>

            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{
                paddingTop: '10px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
