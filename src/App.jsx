import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import TradingChart from './components/TradingChart'
import Orderbook from './components/Orderbook'
import OrderEntry from './components/OrderEntry'
import PositionTable from './components/PositionTable'
import MarketStats from './components/MarketStats'
import TradeHistory from './components/TradeHistory'

function App() {
  const [selectedMarket, setSelectedMarket] = useState('SOL-USD')
  const [walletConnected, setWalletConnected] = useState(false)
  const [positions, setPositions] = useState([])
  const [orders, setOrders] = useState([])
  const [balance, setBalance] = useState(10000)

  const markets = [
    { symbol: 'SOL-USD', price: 98.45, change: 2.34, volume: '1.2M' },
    { symbol: 'BTC-USD', price: 43250.80, change: -1.23, volume: '5.8M' },
    { symbol: 'ETH-USD', price: 2456.90, change: 3.45, volume: '3.2M' },
    { symbol: 'AVAX-USD', price: 38.72, change: 1.87, volume: '890K' },
  ]

  const currentMarket = markets.find(m => m.symbol === selectedMarket) || markets[0]

  const handlePlaceOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      market: selectedMarket,
      timestamp: new Date(),
      status: 'filled'
    }
    
    setOrders(prev => [newOrder, ...prev])
    
    // Create position if it's a new trade
    if (orderData.type === 'market') {
      const newPosition = {
        id: Date.now(),
        market: selectedMarket,
        side: orderData.side,
        size: orderData.quantity,
        entryPrice: currentMarket.price,
        leverage: orderData.leverage || 1,
        pnl: 0,
        liquidationPrice: orderData.side === 'long' 
          ? currentMarket.price * 0.8 
          : currentMarket.price * 1.2
      }
      setPositions(prev => [newPosition, ...prev])
    }
  }

  const handleClosePosition = (positionId) => {
    setPositions(prev => prev.filter(p => p.id !== positionId))
  }

  return (
    <div className="flex h-screen bg-bg text-text-primary overflow-hidden">
      <Sidebar 
        markets={markets}
        selectedMarket={selectedMarket}
        onMarketSelect={setSelectedMarket}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar 
          walletConnected={walletConnected}
          onWalletToggle={() => setWalletConnected(!walletConnected)}
          balance={balance}
        />
        
        <div className="flex-1 grid grid-cols-12 gap-1 p-1 min-h-0">
          {/* Left Panel - Chart and Positions */}
          <div className="col-span-8 flex flex-col gap-1 min-h-0">
            <div className="bg-surface rounded-md p-4 flex-1 min-h-0">
              <MarketStats market={currentMarket} />
              <TradingChart market={currentMarket} />
            </div>
            
            <div className="bg-surface rounded-md p-4 h-48 overflow-auto">
              <PositionTable 
                positions={positions}
                onClosePosition={handleClosePosition}
              />
            </div>
          </div>
          
          {/* Right Panel - Orderbook and Order Entry */}
          <div className="col-span-4 flex flex-col gap-1 min-h-0">
            <div className="bg-surface rounded-md p-4 flex-1 min-h-0">
              <Orderbook market={currentMarket} />
            </div>
            
            <div className="bg-surface rounded-md p-4">
              <OrderEntry 
                market={currentMarket}
                onPlaceOrder={handlePlaceOrder}
                walletConnected={walletConnected}
              />
            </div>
            
            <div className="bg-surface rounded-md p-4 h-32 overflow-auto">
              <TradeHistory orders={orders} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App