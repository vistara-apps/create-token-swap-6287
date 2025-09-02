import React, { useState } from 'react';
import { ArrowUpDown, Settings, Info } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useTransactionContext } from '../contexts/TransactionContext';
import TokenSelector from './TokenSelector';
import SwapSettings from './SwapSettings';

const SwapInterface = () => {
  const { isConnected } = useAccount();
  const { addTransaction } = useTransactionContext();
  
  const [fromToken, setFromToken] = useState({
    symbol: 'ETH',
    name: 'Ethereum',
    balance: '2.5',
    icon: '⟠'
  });
  
  const [toToken, setToToken] = useState({
    symbol: 'USDC',
    name: 'USD Coin',
    balance: '1,250.00',
    icon: '⚪'
  });
  
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [slippage, setSlippage] = useState('0.5');
  const [isSwapping, setIsSwapping] = useState(false);

  const exchangeRate = 2500; // Mock exchange rate

  const handleFromAmountChange = (value) => {
    setFromAmount(value);
    if (value) {
      const calculated = (parseFloat(value) * exchangeRate).toFixed(2);
      setToAmount(calculated);
    } else {
      setToAmount('');
    }
  };

  const handleTokenSwap = () => {
    const tempToken = fromToken;
    setFromToken(toToken);
    setToToken(tempToken);
    
    const tempAmount = fromAmount;
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };

  const handleSwap = async () => {
    if (!isConnected || !fromAmount || !toAmount) return;
    
    setIsSwapping(true);
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add transaction to history
    const transaction = {
      id: Date.now().toString(),
      type: 'swap',
      fromToken: fromToken.symbol,
      toToken: toToken.symbol,
      fromAmount,
      toAmount,
      timestamp: new Date().toISOString(),
      status: 'completed',
      hash: `0x${Math.random().toString(16).substr(2, 64)}`
    };
    
    addTransaction(transaction);
    
    // Reset form
    setFromAmount('');
    setToAmount('');
    setIsSwapping(false);
  };

  return (
    <div className="glass-effect rounded-2xl p-6">
      {/* Header with Settings */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Swap Tokens</h2>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Settings className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <SwapSettings 
          slippage={slippage}
          setSlippage={setSlippage}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* From Token */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm text-gray-400">From</label>
          <span className="text-sm text-gray-400">
            Balance: {fromToken.balance} {fromToken.symbol}
          </span>
        </div>
        
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <input
              type="number"
              placeholder="0.0"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              className="bg-transparent text-2xl font-semibold text-white outline-none flex-1"
            />
            <TokenSelector 
              token={fromToken}
              onTokenSelect={setFromToken}
            />
          </div>
        </div>
      </div>

      {/* Swap Button */}
      <div className="flex justify-center mb-4">
        <button
          onClick={handleTokenSwap}
          className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          <ArrowUpDown className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* To Token */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm text-gray-400">To</label>
          <span className="text-sm text-gray-400">
            Balance: {toToken.balance} {toToken.symbol}
          </span>
        </div>
        
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <input
              type="number"
              placeholder="0.0"
              value={toAmount}
              readOnly
              className="bg-transparent text-2xl font-semibold text-white outline-none flex-1"
            />
            <TokenSelector 
              token={toToken}
              onTokenSelect={setToToken}
            />
          </div>
        </div>
      </div>

      {/* Exchange Rate Info */}
      {fromAmount && toAmount && (
        <div className="bg-gray-800 rounded-lg p-3 mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <Info className="w-4 h-4" />
            <span>
              1 {fromToken.symbol} = {exchangeRate.toLocaleString()} {toToken.symbol}
            </span>
          </div>
        </div>
      )}

      {/* Swap Button */}
      <button
        onClick={handleSwap}
        disabled={!isConnected || !fromAmount || !toAmount || isSwapping}
        className={`w-full py-4 rounded-xl font-semibold transition-colors ${
          !isConnected || !fromAmount || !toAmount || isSwapping
            ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {!isConnected 
          ? 'Connect Wallet'
          : isSwapping 
          ? 'Swapping...'
          : fromAmount && toAmount
          ? `Swap ${fromToken.symbol} for ${toToken.symbol}`
          : 'Enter Amount'
        }
      </button>
    </div>
  );
};

export default SwapInterface;