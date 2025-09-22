import React, { useState, useEffect } from 'react'

const Orderbook = ({ market }) => {
  const [orderbook, setOrderbook] = useState({ bids: [], asks: [] })

  useEffect(() => {
    // Generate mock orderbook data
    const generateOrderbook = () => {
      const basePrice = market.price
      const bids = []
      const asks = []
      
      // Generate bid orders (below market price)
      for (let i = 0; i < 10; i++) {
        const price = basePrice - (i + 1) * (basePrice * 0.001)
        const size = Math.random() * 100 + 10
        bids.push({
          price: Math.round(price * 100) / 100,
          size: Math.round(size * 100) / 100,
          total: Math.round(size * price * 100) / 100
        })
      }
      
      // Generate ask orders (above market price)
      for (let i = 0; i < 10; i++) {
        const price = basePrice + (i + 1) * (basePrice * 0.001)
        const size = Math.random() * 100 + 10
        asks.push({
          price: Math.round(price * 100) / 100,
          size: Math.round(size * 100) / 100,
          total: Math.round(size * price * 100) / 100
        })
      }
      
      return { bids, asks: asks.reverse() }
    }

    setOrderbook(generateOrderbook())
    const interval = setInterval(() => setOrderbook(generateOrderbook()), 2000)
    return () => clearInterval(interval)
  }, [market])

  const OrderRow = ({ order, type }) => (
    <div className="flex justify-between items-center py-1 px-2 hover:bg-gray-800/50 cursor-pointer text-sm">
      <span className={type === 'bid' ? 'text-green' : 'text-red'}>
        ${order.price.toLocaleString()}
      </span>
      <span className="text-text-secondary">{order.size}</span>
      <span className="text-text-secondary">${order.total.toLocaleString()}</span>
    </div>
  )

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Order Book</h3>
        <span className="text-sm text-text-secondary">Spread: 0.02%</span>
      </div>
      
      <div className="flex justify-between text-sm text-text-secondary mb-2 px-2">
        <span>Price</span>
        <span>Size</span>
        <span>Total</span>
      </div>
      
      <div className="flex-1 overflow-hidden">
        {/* Asks (Sell orders) */}
        <div className="h-1/2 overflow-auto scrollbar-thin">
          {orderbook.asks.map((ask, index) => (
            <OrderRow key={`ask-${index}`} order={ask} type="ask" />
          ))}
        </div>
        
        {/* Current price */}
        <div className="py-2 px-2 bg-gray-800/50 border-y border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">${market.price.toLocaleString()}</span>
            <span className={`text-sm ${market.change >= 0 ? 'text-green' : 'text-red'}`}>
              {market.change >= 0 ? '↗' : '↘'} {Math.abs(market.change)}%
            </span>
          </div>
        </div>
        
        {/* Bids (Buy orders) */}
        <div className="h-1/2 overflow-auto scrollbar-thin">
          {orderbook.bids.map((bid, index) => (
            <OrderRow key={`bid-${index}`} order={bid} type="bid" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Orderbook