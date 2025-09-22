import React from 'react'
import { Clock } from 'lucide-react'

const TradeHistory = ({ orders }) => {
  if (orders.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Recent Trades</h3>
        <div className="text-center py-4 text-text-secondary">
          <Clock size={24} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">No recent trades</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Trades</h3>
        <span className="text-sm text-text-secondary">{orders.length} trade(s)</span>
      </div>
      
      <div className="space-y-2 max-h-32 overflow-y-auto scrollbar-thin">
        {orders.slice(0, 10).map((order) => (
          <div key={order.id} className="flex justify-between items-center p-2 bg-gray-800/30 rounded text-sm">
            <div className="flex items-center gap-2">
              <span className={`font-medium ${order.side === 'long' ? 'text-green' : 'text-red'}`}>
                {order.side.toUpperCase()}
              </span>
              <span>{order.market}</span>
            </div>
            <div className="text-right">
              <div>{order.quantity} @ ${order.price.toFixed(2)}</div>
              <div className="text-xs text-text-secondary">
                {order.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TradeHistory