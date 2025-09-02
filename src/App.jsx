import React, { useState } from 'react';
import Header from './components/Header';
import SwapInterface from './components/SwapInterface';
import TransactionHistory from './components/TransactionHistory';
import { TransactionProvider } from './contexts/TransactionContext';

function App() {
  const [activeTab, setActiveTab] = useState('swap');

  return (
    <TransactionProvider>
      <div className="min-h-screen">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto">
            {/* Tab Navigation */}
            <div className="flex mb-6 glass-effect rounded-lg p-1">
              <button
                onClick={() => setActiveTab('swap')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'swap'
                    ? 'bg-white text-gray-900'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Swap Tokens
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'history'
                    ? 'bg-white text-gray-900'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Transaction History
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'swap' && <SwapInterface />}
            {activeTab === 'history' && <TransactionHistory />}
          </div>
        </main>
      </div>
    </TransactionProvider>
  );
}

export default App;