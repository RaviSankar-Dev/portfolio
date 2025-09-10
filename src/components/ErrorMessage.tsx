import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-xl p-6 shadow-sm">
      <div className="flex items-center space-x-4">
        <AlertCircle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-yellow-800">Warning</h3>
          <p className="text-yellow-700 mt-1">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry</span>
          </button>
        )}
      </div>
    </div>
  );
};
