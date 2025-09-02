import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ArrowLeftRight } from 'lucide-react';

const Header = () => {
  return (
    <header className="glass-effect border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ArrowLeftRight className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-white">TokenSwap</h1>
          </div>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;