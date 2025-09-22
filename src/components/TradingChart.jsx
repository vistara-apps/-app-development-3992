import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { TrendingUp, TrendingDown } from 'lucide-react'

const TradingChart = ({ market }) => {
  const [chartData, setChartData] = useState([])
  const [timeframe, setTimeframe] = useState('1H')

  useEffect(() => {
    // Generate mock price data
    const generateData = () => {
      const data = []
      const basePrice = market.price
      const now = Date.now()
      
      for (let i = 100; i >= 0; i--) {
        const timestamp = now - (i * 60000) // 1 minute intervals
        const volatility = Math.random() * 0.02 - 0.01 // ±1% volatility
        const price = basePrice * (1 + volatility * (Math.random() * 2 - 1))
        
        data.push({
          time: new Date(timestamp).toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          }),
          price: Math.round(price * 100) / 100,
          volume: Math.floor(Math.random() * 1000000)
        })
      }
      return data
    }

    setChartData(generateData())
  }, [market])

  const timeframes = ['1M', '5M', '15M', '1H', '4H', '1D']

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-gray-700 p-3 rounded-md">
          <p className="text-text-secondary">{`Time: ${label}`}</p>
          <p className="text-text-primary">
            {`Price: $${payload[0].value.toLocaleString()}`}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-semibold">{market.symbol}</h3>
          <div className="flex items-center gap-2">
            {market.change >= 0 ? (
              <TrendingUp className="text-green" size={20} />
            ) : (
              <TrendingDown className="text-red" size={20} />
            )}
            <span className={`font-medium ${market.change >= 0 ? 'text-green' : 'text-red'}`}>
              {market.change >= 0 ? '+' : ''}{market.change}%
            </span>
          </div>
        </div>
        
        <div className="flex gap-1">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-sm rounded transition-colors ${
                timeframe === tf
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-gray-800'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis 
              domain={['dataMin - 10', 'dataMax + 10']}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="price"
              stroke={market.change >= 0 ? '#10b981' : '#ef4444'}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: market.change >= 0 ? '#10b981' : '#ef4444' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TradingChart