import React from 'react'
import { Wallet, Bell, User } from 'lucide-react'

const TopBar = ({ walletConnected, onWalletToggle, balance }) => {
  return (
    <div className="h-16 bg-surface border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold">Perpetual Futures</h2>
          <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
            GASLESS
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-sm text-text-secondary">
          Balance: <span className="text-text-primary font-medium">${balance.toLocaleString()}</span>
        </div>
        
        <button className="p-2 hover:bg-gray-800 rounded-md">
          <Bell size={20} />
        </button>
        
        <button
          onClick={onWalletToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
            walletConnected
              ? 'bg-green/20 text-green'
              : 'bg-primary text-white hover:bg-primary/80'
          }`}
        >
          <Wallet size={18} />
          {walletConnected ? 'Connected' : 'Connect Wallet'}
        </button>
        
        <button className="p-2 hover:bg-gray-800 rounded-md">
          <User size={20} />
        </button>
      </div>
    </div>
  )
}

export default TopBar