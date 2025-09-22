import React, { useState } from 'react'
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react'

const OrderEntry = ({ market, onPlaceOrder, walletConnected }) => {
  const [orderType, setOrderType] = useState('market')
  const [side, setSide] = useState('long')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [leverage, setLeverage] = useState(1)
  const [takeProfit, setTakeProfit] = useState('')
  const [stopLoss, setStopLoss] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!walletConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    if (!quantity) {
      alert('Please enter quantity')
      return
    }

    const orderData = {
      type: orderType,
      side,
      quantity: parseFloat(quantity),
      price: orderType === 'limit' ? parseFloat(price) : market.price,
      leverage,
      takeProfit: takeProfit ? parseFloat(takeProfit) : null,
      stopLoss: stopLoss ? parseFloat(stopLoss) : null
    }

    onPlaceOrder(orderData)
    
    // Reset form
    setQuantity('')
    setPrice('')
    setTakeProfit('')
    setStopLoss('')
  }

  const calculateMargin = () => {
    if (!quantity) return 0
    const notionalValue = parseFloat(quantity) * market.price
    return notionalValue / leverage
  }

  const calculateLiquidationPrice = () => {
    if (!quantity) return 0
    const margin = calculateMargin()
    const maintenanceMargin = margin * 0.05 // 5% maintenance margin
    
    if (side === 'long') {
      return market.price - (maintenanceMargin / parseFloat(quantity))
    } else {
      return market.price + (maintenanceMargin / parseFloat(quantity))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Order Entry</h3>
        <Calculator size={18} className="text-text-secondary" />
      </div>
      
      {/* Order Type Tabs */}
      <div className="flex bg-gray-800 rounded-md p-1">
        {['market', 'limit'].map((type) => (
          <button
            key={type}
            onClick={() => setOrderType(type)}
            className={`flex-1 py-2 px-3 rounded text-sm capitalize transition-colors ${
              orderType === type
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {type}
          </button>
        ))}
      </div>
      
      {/* Side Selection */}
      <div className="flex gap-2">
        <button
          onClick={() => setSide('long')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md transition-colors ${
            side === 'long'
              ? 'bg-green/20 text-green border border-green'
              : 'bg-gray-800 text-text-secondary hover:bg-gray-700'
          }`}
        >
          <TrendingUp size={18} />
          Long
        </button>
        <button
          onClick={() => setSide('short')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md transition-colors ${
            side === 'short'
              ? 'bg-red/20 text-red border border-red'
              : 'bg-gray-800 text-text-secondary hover:bg-gray-700'
          }`}
        >
          <TrendingDown size={18} />
          Short
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Price Input (for limit orders) */}
        {orderType === 'limit' && (
          <div>
            <label className="block text-sm text-text-secondary mb-1">Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={`$${market.price}`}
              className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:border-primary focus:outline-none"
              step="0.01"
            />
          </div>
        )}
        
        {/* Quantity Input */}
        <div>
          <label className="block text-sm text-text-secondary mb-1">Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="0.00"
            className="w-full p-3 bg-gray-800 rounded-md border border-gray-700 focus:border-primary focus:outline-none"
            step="0.01"
            required
          />
        </div>
        
        {/* Leverage Slider */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">
            Leverage: {leverage}x
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={leverage}
            onChange={(e) => setLeverage(parseInt(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>1x</span>
            <span>20x</span>
          </div>
        </div>
        
        {/* Advanced Options */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-text-secondary mb-1">Take Profit</label>
            <input
              type="number"
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              placeholder="Optional"
              className="w-full p-2 bg-gray-800 rounded-md border border-gray-700 focus:border-primary focus:outline-none text-sm"
              step="0.01"
            />
          </div>
          
          <div>
            <label className="block text-sm text-text-secondary mb-1">Stop Loss</label>
            <input
              type="number"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              placeholder="Optional"
              className="w-full p-2 bg-gray-800 rounded-md border border-gray-700 focus:border-primary focus:outline-none text-sm"
              step="0.01"
            />
          </div>
        </div>
        
        {/* Order Summary */}
        {quantity && (
          <div className="bg-gray-800 rounded-md p-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Margin Required:</span>
              <span>${calculateMargin().toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Liquidation Price:</span>
              <span className={side === 'long' ? 'text-red' : 'text-green'}>
                ${calculateLiquidationPrice().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Fees:</span>
              <span>$0.00 (Gasless)</span>
            </div>
          </div>
        )}
        
        {/* Submit Button */}
        <button
          type="submit"
          disabled={!walletConnected}
          className={`w-full py-3 rounded-md font-semibold transition-colors ${
            walletConnected
              ? side === 'long'
                ? 'bg-green hover:bg-green/80 text-white'
                : 'bg-red hover:bg-red/80 text-white'
              : 'bg-gray-700 text-text-secondary cursor-not-allowed'
          }`}
        >
          {!walletConnected 
            ? 'Connect Wallet' 
            : `${side === 'long' ? 'Buy' : 'Sell'} ${market.symbol.split('-')[0]}`
          }
        </button>
      </form>
    </div>
  )
}

export default OrderEntry