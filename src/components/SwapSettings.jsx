import React from 'react';
import { X } from 'lucide-react';

const SwapSettings = ({ slippage, setSlippage, onClose }) => {
  const presetSlippages = ['0.1', '0.5', '1.0'];

  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Swap Settings</h3>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-700 transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Slippage Tolerance
          </label>
          <div className="flex items-center space-x-2">
            {presetSlippages.map((preset) => (
              <button
                key={preset}
                onClick={() => setSlippage(preset)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  slippage === preset
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {preset}%
              </button>
            ))}
            <div className="flex items-center">
              <input
                type="number"
                value={slippage}
                onChange={(e) => setSlippage(e.target.value)}
                className="w-16 px-2 py-1 bg-gray-700 rounded text-white text-sm outline-none"
                step="0.1"
                min="0"
                max="50"
              />
              <span className="text-gray-400 text-sm ml-1">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwapSettings;