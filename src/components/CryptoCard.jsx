import React from 'react'
import { motion } from 'framer-motion'

const CryptoCard = ({ crypto, delay = 0 }) => {
  const formatPrice = (price) => {
    if (price < 1) {
      return `$${price.toFixed(6)}`
    } else if (price < 100) {
      return `$${price.toFixed(4)}`
    } else {
      return `$${price.toLocaleString()}`
    }
  }

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`
    } else {
      return `$${marketCap.toLocaleString()}`
    }
  }

  const formatVolume = (volume) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`
    } else {
      return `$${volume.toLocaleString()}`
    }
  }

  const getPriceChangeColor = (change) => {
    return change >= 0 ? 'text-crypto-green' : 'text-crypto-red'
  }

  const getPriceChangeIcon = (change) => {
    return change >= 0 ? '📈' : '📉'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        delay,
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05,
        y: -5,
        transition: { duration: 0.2 }
      }}
      className="card p-6 hover:shadow-2xl transition-all duration-300 glass-effect"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <motion.img
            src={crypto.image}
            alt={crypto.name}
            className="w-12 h-12 rounded-full"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          />
          <div>
            <h3 className="text-xl font-bold text-white">
              {crypto.name}
            </h3>
            <p className="text-sm text-gray-400 uppercase font-semibold">
              {crypto.symbol}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400">Rank</span>
          <p className="text-2xl font-bold text-crypto-blue">
            #{crypto.market_cap_rank}
          </p>
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <p className="text-sm text-gray-400 mb-2 font-medium">Current Price</p>
        <p className="text-3xl font-bold text-white">
          {formatPrice(crypto.current_price)}
        </p>
      </div>

      {/* Price Change */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400 font-medium">24h Change</span>
          <div className={`flex items-center space-x-2 ${getPriceChangeColor(crypto.price_change_percentage_24h)}`}>
            <span className="text-lg">{getPriceChangeIcon(crypto.price_change_percentage_24h)}</span>
            <span className="font-bold text-lg">
              {crypto.price_change_percentage_24h?.toFixed(2)}%
            </span>
          </div>
        </div>
        <div className="mb-3">
          <div className={`text-sm font-semibold ${getPriceChangeColor(crypto.price_change_24h)}`}>
            {crypto.price_change_24h >= 0 ? '+' : ''}{formatPrice(crypto.price_change_24h)}
          </div>
        </div>
        
        {/* Price Change Bar */}
        <div className="w-full bg-crypto-light rounded-full h-2">
          <motion.div
            className={`h-2 rounded-full ${
              crypto.price_change_percentage_24h >= 0 ? 'bg-crypto-green' : 'bg-crypto-red'
            }`}
            initial={{ width: 0 }}
            animate={{ 
              width: `${Math.min(Math.abs(crypto.price_change_percentage_24h) * 2, 100)}%` 
            }}
            transition={{ duration: 1, delay: delay + 0.5 }}
          />
        </div>
      </div>

      {/* Market Cap & Volume */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-gray-400 font-medium mb-1">Market Cap</div>
          <div className="text-sm font-bold text-white">
            {formatMarketCap(crypto.market_cap)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 font-medium mb-1">24h Volume</div>
          <div className="text-sm font-bold text-white">
            {formatVolume(crypto.total_volume)}
          </div>
        </div>
      </div>

      {/* Glow Effect */}
      <div className={`absolute inset-0 rounded-xl opacity-20 blur-xl ${
        crypto.price_change_percentage_24h >= 0 ? 'bg-crypto-green' : 'bg-crypto-red'
      } -z-10`} />
    </motion.div>
  )
}

export default CryptoCard