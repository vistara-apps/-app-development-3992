import React from 'react'
import { X, TrendingUp, TrendingDown } from 'lucide-react'

const PositionTable = ({ positions, onClosePosition }) => {
  if (positions.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Open Positions</h3>
        <div className="text-center py-8 text-text-secondary">
          <p>No open positions</p>
          <p className="text-sm mt-1">Place an order to start trading</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Open Positions</h3>
        <span className="text-sm text-text-secondary">{positions.length} position(s)</span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left py-2 text-text-secondary">Market</th>
              <th className="text-left py-2 text-text-secondary">Side</th>
              <th className="text-right py-2 text-text-secondary">Size</th>
              <th className="text-right py-2 text-text-secondary">Entry Price</th>
              <th className="text-right py-2 text-text-secondary">Leverage</th>
              <th className="text-right py-2 text-text-secondary">PnL</th>
              <th className="text-right py-2 text-text-secondary">Liq. Price</th>
              <th className="text-center py-2 text-text-secondary">Action</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position) => {
              const currentPnl = Math.random() * 200 - 100 // Mock PnL calculation
              const pnlPercentage = (currentPnl / (position.size * position.entryPrice)) * 100
              
              return (
                <tr key={position.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="py-3">
                    <span className="font-medium">{position.market}</span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1">
                      {position.side === 'long' ? (
                        <TrendingUp size={16} className="text-green" />
                      ) : (
                        <TrendingDown size={16} className="text-red" />
                      )}
                      <span className={position.side === 'long' ? 'text-green' : 'text-red'}>
                        {position.side.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="text-right py-3">{position.size}</td>
                  <td className="text-right py-3">${position.entryPrice.toLocaleString()}</td>
                  <td className="text-right py-3">{position.leverage}x</td>
                  <td className="text-right py-3">
                    <div className={`${currentPnl >= 0 ? 'text-green' : 'text-red'}`}>
                      <div>${currentPnl.toFixed(2)}</div>
                      <div className="text-xs">
                        ({pnlPercentage >= 0 ? '+' : ''}{pnlPercentage.toFixed(2)}%)
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-3 text-red">
                    ${position.liquidationPrice.toFixed(2)}
                  </td>
                  <td className="text-center py-3">
                    <button
                      onClick={() => onClosePosition(position.id)}
                      className="p-1 hover:bg-red/20 text-red rounded transition-colors"
                      title="Close Position"
                    >
                      <X size={16} />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PositionTable