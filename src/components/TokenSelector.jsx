import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const POPULAR_TOKENS = [
  { symbol: 'ETH', name: 'Ethereum', icon: '⟠', balance: '2.5' },
  { symbol: 'USDC', name: 'USD Coin', icon: '⚪', balance: '1,250.00' },
  { symbol: 'USDT', name: 'Tether', icon: '⚪', balance: '500.00' },
  { symbol: 'WBTC', name: 'Wrapped Bitcoin', icon: '₿', balance: '0.05' },
  { symbol: 'UNI', name: 'Uniswap', icon: '🦄', balance: '25.0' },
  { symbol: 'LINK', name: 'Chainlink', icon: '🔗', balance: '100.0' },
];

const TokenSelector = ({ token, onTokenSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTokens = POPULAR_TOKENS.filter(t =>
    t.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleTokenSelect = (selectedToken) => {
    onTokenSelect(selectedToken);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 rounded-lg px-3 py-2 transition-colors"
      >
        <span className="text-lg">{token.icon}</span>
        <span className="font-semibold text-white">{token.symbol}</span>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-gray-800 rounded-xl border border-gray-700 shadow-lg z-50">
          {/* Search */}
          <div className="p-4 border-b border-gray-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tokens"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-700 rounded-lg text-white placeholder-gray-400 outline-none"
              />
            </div>
          </div>

          {/* Token List */}
          <div className="max-h-60 overflow-y-auto">
            {filteredTokens.map((t) => (
              <button
                key={t.symbol}
                onClick={() => handleTokenSelect(t)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{t.icon}</span>
                  <div className="text-left">
                    <div className="font-semibold text-white">{t.symbol}</div>
                    <div className="text-sm text-gray-400">{t.name}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white">{t.balance}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default TokenSelector;