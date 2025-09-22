import React from 'react'
import { TrendingUp, BarChart3, Settings, Users } from 'lucide-react'

const Sidebar = ({ markets, selectedMarket, onMarketSelect }) => {
  const navItems = [
    { icon: TrendingUp, label: 'Trade', active: true },
    { icon: BarChart3, label: 'Portfolio', active: false },
    { icon: Users, label: 'Social', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ]

  return (
    <div className="w-64 bg-surface border-r border-gray-800 flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-accent">SolPerps</h1>
        <p className="text-sm text-text-secondary">Gasless Perpetuals</p>
      </div>
      
      <nav className="p-4 border-b border-gray-800">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center gap-3 p-3 rounded-md mb-2 transition-colors ${
              item.active 
                ? 'bg-primary/20 text-primary' 
                : 'text-text-secondary hover:bg-gray-800'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 flex-1">
        <h3 className="text-sm font-semibold text-text-secondary mb-3">Markets</h3>
        <div className="space-y-1">
          {markets.map((market) => (
            <button
              key={market.symbol}
              onClick={() => onMarketSelect(market.symbol)}
              className={`w-full p-3 rounded-md text-left transition-colors ${
                selectedMarket === market.symbol
                  ? 'bg-primary/20 text-primary'
                  : 'hover:bg-gray-800'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">{market.symbol}</span>
                <span className={`text-sm ${
                  market.change >= 0 ? 'text-green' : 'text-red'
                }`}>
                  {market.change >= 0 ? '+' : ''}{market.change}%
                </span>
              </div>
              <div className="flex justify-between text-sm text-text-secondary mt-1">
                <span>${market.price.toLocaleString()}</span>
                <span>{market.volume}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Sidebar