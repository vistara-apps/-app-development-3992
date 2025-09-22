import React from 'react'

const MarketStats = ({ market }) => {
  const stats = [
    { label: 'Price', value: `$${market.price.toLocaleString()}`, change: market.change },
    { label: '24h Volume', value: market.volume, change: null },
    { label: 'Open Interest', value: '$15.2M', change: 2.1 },
    { label: 'Funding Rate', value: '0.0125%', change: null },
  ]

  return (
    <div className="flex items-center gap-8 mb-6 pb-4 border-b border-gray-800">
      {stats.map((stat, index) => (
        <div key={index} className="flex flex-col">
          <span className="text-sm text-text-secondary">{stat.label}</span>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">{stat.value}</span>
            {stat.change !== null && (
              <span className={`text-sm ${stat.change >= 0 ? 'text-green' : 'text-red'}`}>
                {stat.change >= 0 ? '+' : ''}{stat.change}%
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default MarketStats