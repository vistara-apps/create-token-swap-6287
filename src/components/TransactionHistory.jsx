import React, { useState } from 'react';
import { ExternalLink, Filter, ArrowUpRight, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useTransactionContext } from '../contexts/TransactionContext';

const TransactionHistory = () => {
  const { transactions } = useTransactionContext();
  const [filter, setFilter] = useState('all');

  const filteredTransactions = transactions.filter(tx => {
    if (filter === 'all') return true;
    return tx.status === filter;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateHash = (hash) => {
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  };

  return (
    <div className="glass-effect rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Transaction History</h2>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-700 text-white rounded-lg px-3 py-1 text-sm outline-none"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">No transactions found</div>
            <p className="text-sm text-gray-500">
              Your swap transactions will appear here
            </p>
          </div>
        ) : (
          filteredTransactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(tx.status)}
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium">
                        {tx.fromAmount} {tx.fromToken}
                      </span>
                      <ArrowUpRight className="w-3 h-3 text-gray-400" />
                      <span className="text-white font-medium">
                        {tx.toAmount} {tx.toToken}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <span>{formatDate(tx.timestamp)}</span>
                      <span>•</span>
                      <span className="capitalize">{tx.status}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 font-mono">
                    {truncateHash(tx.hash)}
                  </span>
                  <a
                    href={`https://etherscan.io/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded hover:bg-gray-700 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      {transactions.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">
                {transactions.length}
              </div>
              <div className="text-sm text-gray-400">Total</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">
                {transactions.filter(tx => tx.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-400">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                {transactions.filter(tx => tx.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-400">Pending</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;