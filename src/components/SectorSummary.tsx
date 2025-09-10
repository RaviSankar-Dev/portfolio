import React from 'react';
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { SectorSummary as SectorSummaryType } from '../types/portfolio';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface SectorSummaryProps {
  sectorSummary: SectorSummaryType;
  isExpanded: boolean;
  onToggle: () => void;
}

export const SectorSummary: React.FC<SectorSummaryProps> = ({
  sectorSummary,
  isExpanded,
  onToggle
}) => {
  const isPositive = sectorSummary.totalGainLoss >= 0;

  return (
    <div className="bg-gradient-to-r from-yellow-50 via-green-50 to-white border-l-4 border-yellow-400 rounded-xl shadow-sm">
      <div 
        className="flex items-center justify-between p-5 cursor-pointer hover:bg-gradient-to-r hover:from-yellow-100 hover:via-green-100 hover:to-white transition-colors duration-300 rounded-xl"
        onClick={onToggle}
      >
        {/* Left Section */}
        <div className="flex items-center space-x-3">
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-yellow-600" />
          ) : (
            <ChevronRight className="w-5 h-5 text-green-600" />
          )}
          <div>
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">
              {sectorSummary.sector} Sector
            </h3>
            <p className="text-sm text-gray-600">
              {sectorSummary.stocks.length} holdings
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-8">
          <div className="text-right">
            <p className="text-sm text-gray-600">Investment</p>
            <p className="font-semibold text-yellow-700">
              {formatCurrency(sectorSummary.totalInvestment)}
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-gray-600">Present Value</p>
            <p className="font-semibold text-green-700">
              {formatCurrency(sectorSummary.totalPresentValue)}
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-gray-600">Gain/Loss</p>
            <div className="flex items-center space-x-1">
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
              <div>
                <p className={`font-semibold ${
                  isPositive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(sectorSummary.totalGainLoss)}
                </p>
                <p className={`text-sm ${
                  isPositive ? 'text-green-500' : 'text-red-500'
                }`}>
                  {formatPercentage(sectorSummary.gainLossPercentage)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
