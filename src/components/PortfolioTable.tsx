import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  ColumnDef,
} from '@tanstack/react-table';
import { TrendingUp, TrendingDown, Star, AlertTriangle, RefreshCw } from 'lucide-react';
import { Stock } from '../types/portfolio';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface PortfolioTableProps {
  stocks: Stock[];
  loading?: boolean;
}

const columnHelper = createColumnHelper<Stock>();

export const PortfolioTable: React.FC<PortfolioTableProps> = ({ stocks, loading }) => {
  const columns = useMemo<ColumnDef<Stock, any>[]>(() => [
    columnHelper.accessor('particulars', {
      header: 'Stock',
      cell: ({ row }) => (
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            {row.original.stage2 ? (
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
            ) : (
              <div className="w-5 h-5" />
            )}
          </div>
          <div>
            <div className="font-semibold text-gray-900">{row.original.particulars}</div>
            <div className="text-sm text-gray-500">{row.original.nseCode}</div>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('purchasePrice', {
      header: 'Purchase Price',
      cell: ({ getValue }) => (
        <span className="font-medium text-gray-800">
          {formatCurrency(getValue())}
        </span>
      ),
    }),
    columnHelper.accessor('quantity', {
      header: 'Qty',
      cell: ({ getValue }) => (
        <span className="font-medium text-gray-800">{getValue()}</span>
      ),
    }),
    columnHelper.accessor('investment', {
      header: 'Investment',
      cell: ({ getValue }) => (
        <span className="font-semibold text-yellow-900">
          {formatCurrency(getValue())}
        </span>
      ),
    }),
    columnHelper.accessor('portfolioPercentage', {
      header: 'Portfolio %',
      cell: ({ getValue }) => (
        <span className="font-medium text-green-700">
          {getValue()}%
        </span>
      ),
    }),
    columnHelper.accessor('cmp', {
      header: 'CMP',
      cell: ({ getValue, row }) => {
        const currentPrice = getValue();
        const purchasePrice = row.original.purchasePrice;
        const priceChange = ((currentPrice - purchasePrice) / purchasePrice) * 100;
        const isPositive = priceChange >= 0;
        
        return (
          <div className="text-right">
            <div className="font-semibold text-gray-900">
              {formatCurrency(currentPrice)}
            </div>
            <div className={`text-sm flex items-center justify-end space-x-1 ${
              isPositive ? 'text-green-600' : 'text-yellow-600'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{formatPercentage(priceChange)}</span>
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor('presentValue', {
      header: 'Present Value',
      cell: ({ getValue }) => (
        <span className="font-semibold text-green-900">
          {formatCurrency(getValue())}
        </span>
      ),
    }),
    columnHelper.accessor('gainLoss', {
      header: 'Gain/Loss',
      cell: ({ getValue, row }) => {
        const gainLoss = getValue();
        const gainLossPercentage = row.original.gainLossPercentage;
        const isPositive = gainLoss >= 0;
        
        return (
          <div className="text-right">
            <div className={`font-semibold flex items-center justify-end space-x-1 ${
              isPositive ? 'text-green-600' : 'text-yellow-600'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{formatCurrency(gainLoss)}</span>
            </div>
            <div className={`text-sm ${
              isPositive ? 'text-green-600' : 'text-yellow-600'
            }`}>
              {formatPercentage(gainLossPercentage)}
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor('peRatio', {
      header: 'P/E Ratio',
      cell: ({ getValue }) => {
        const peRatio = getValue();
        const isHigh = peRatio && peRatio > 50;
        
        return (
          <div className="flex items-center space-x-1">
            {isHigh && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
            <span className={`font-medium ${
              isHigh ? 'text-yellow-700' : 'text-gray-800'
            }`}>
              {peRatio ? peRatio.toFixed(2) : 'N/A'}
            </span>
          </div>
        );
      },
    }),
    columnHelper.accessor('latestEarnings', {
      header: 'Latest Earnings',
      cell: ({ getValue }) => (
        <span className="font-medium text-gray-800">
          {getValue() ? formatCurrency(getValue()!) : 'N/A'}
        </span>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: stocks,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-green-50 rounded-xl shadow-lg overflow-hidden relative">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-yellow-100 border-b border-yellow-200">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    className="px-6 py-4 text-left text-xs font-semibold text-green-700 uppercase tracking-wider"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-yellow-100">
            {table.getRowModel().rows.map(row => (
              <tr 
                key={row.id} 
                className="hover:bg-yellow-50 transition-colors"
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center">
          <div className="flex items-center space-x-2">
            <RefreshCw className="w-5 h-5 animate-spin text-green-600" />
            <span className="text-green-700">Updating prices...</span>
          </div>
        </div>
      )}
    </div>
  );
};
