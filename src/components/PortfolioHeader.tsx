import React from 'react';
import { TrendingUp, TrendingDown, RefreshCw, Activity } from 'lucide-react'; // replaced DollarSign with Activity (can use Bull emoji if preferred)
import { PortfolioData } from '../types/portfolio';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface PortfolioHeaderProps {
  portfolioData: PortfolioData;
  loading: boolean;
  lastUpdated: Date;
  onRefresh: () => void;
}

export const PortfolioHeader: React.FC<PortfolioHeaderProps> = ({
  portfolioData,
  loading,
  lastUpdated,
  onRefresh
}) => {
  const isPositive = portfolioData.totalGainLoss >= 0;

  return (
    <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-lg">
            {/* Bull symbol */}
            <span className="text-white text-2xl font-bold">🐂</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Portfolio Dashboard</h1>
            <p className="text-gray-700">Real-time portfolio tracking and analysis</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Last updated</p>
            <p className="text-sm font-medium text-gray-800">
              {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-700">Total Investment</p>
              <p className="text-2xl font-bold text-yellow-900">
                {formatCurrency(portfolioData.totalInvestment)}
              </p>
            </div>
            <span className="text-yellow-600 text-2xl font-bold">🐂</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-100 to-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">Present Value</p>
              <p className="text-2xl font-bold text-green-900">
                {formatCurrency(portfolioData.totalPresentValue)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className={`bg-gradient-to-r rounded-lg p-4 ${
          isPositive 
            ? 'from-green-100 to-green-200' 
            : 'from-yellow-100 to-yellow-200'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${
                isPositive ? 'text-green-700' : 'text-yellow-700'
              }`}>
                Total Gain/Loss
              </p>
              <p className={`text-2xl font-bold ${
                isPositive ? 'text-green-900' : 'text-yellow-900'
              }`}>
                {formatCurrency(portfolioData.totalGainLoss)}
              </p>
            </div>
            {isPositive ? (
              <TrendingUp className="w-8 h-8 text-green-600" />
            ) : (
              <TrendingDown className="w-8 h-8 text-yellow-600" />
            )}
          </div>
        </div>

        <div className={`bg-gradient-to-r rounded-lg p-4 ${
          isPositive 
            ? 'from-green-100 to-green-200' 
            : 'from-yellow-100 to-yellow-200'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${
                isPositive ? 'text-green-700' : 'text-yellow-700'
              }`}>
                Return %
              </p>
              <p className={`text-2xl font-bold ${
                isPositive ? 'text-green-900' : 'text-yellow-900'
              }`}>
                {formatPercentage(portfolioData.totalGainLossPercentage)}
              </p>
            </div>
            {isPositive ? (
              <TrendingUp className="w-8 h-8 text-green-600" />
            ) : (
              <TrendingDown className="w-8 h-8 text-yellow-600" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
