import React, { useState } from 'react'
import { motion } from 'framer-motion'

const CryptoTable = ({ data, loading }) => {
  const [sortField, setSortField] = useState('market_cap_rank')
  const [sortDirection, setSortDirection] = useState('asc')

  if (loading || !data || data.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-400">Loading table data...</p>
        </motion.div>
      </div>
    )
  }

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

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const sortedData = [...data].sort((a, b) => {
    let aValue = a[sortField]
    let bValue = b[sortField]

    if (sortField === 'name') {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️'
    return sortDirection === 'asc' ? '↑' : '↓'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="overflow-x-auto"
    >
      <div className="min-w-full">
        <table className="w-full">
          <thead>
            <tr className="border-b border-crypto-light">
              <th 
                className="text-left py-4 px-3 text-sm font-bold text-gray-300 cursor-pointer hover:text-white transition-colors uppercase tracking-wider"
                onClick={() => handleSort('market_cap_rank')}
              >
                Rank {getSortIcon('market_cap_rank')}
              </th>
              <th 
                className="text-left py-4 px-3 text-sm font-bold text-gray-300 cursor-pointer hover:text-white transition-colors uppercase tracking-wider"
                onClick={() => handleSort('name')}
              >
                Name {getSortIcon('name')}
              </th>
              <th 
                className="text-right py-4 px-3 text-sm font-bold text-gray-300 cursor-pointer hover:text-white transition-colors uppercase tracking-wider"
                onClick={() => handleSort('current_price')}
              >
                Price {getSortIcon('current_price')}
              </th>
              <th 
                className="text-right py-4 px-3 text-sm font-bold text-gray-300 cursor-pointer hover:text-white transition-colors uppercase tracking-wider"
                onClick={() => handleSort('price_change_percentage_24h')}
              >
                24h % {getSortIcon('price_change_percentage_24h')}
              </th>
              <th 
                className="text-right py-4 px-3 text-sm font-bold text-gray-300 cursor-pointer hover:text-white transition-colors uppercase tracking-wider"
                onClick={() => handleSort('market_cap')}
              >
                Market Cap {getSortIcon('market_cap')}
              </th>
              <th 
                className="text-right py-4 px-3 text-sm font-bold text-gray-300 cursor-pointer hover:text-white transition-colors uppercase tracking-wider"
                onClick={() => handleSort('total_volume')}
              >
                Volume {getSortIcon('total_volume')}
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((crypto, index) => (
              <motion.tr
                key={crypto.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-crypto-light hover:bg-crypto-light/30 transition-all duration-300 group"
              >
                <td className="py-5 px-3">
                  <span className="text-lg font-bold text-crypto-blue">
                    #{crypto.market_cap_rank}
                  </span>
                </td>
                <td className="py-5 px-3">
                  <div className="flex items-center space-x-4">
                    <motion.img
                      src={crypto.image}
                      alt={crypto.name}
                      className="w-10 h-10 rounded-full"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    />
                    <div>
                      <div className="text-lg font-bold text-white group-hover:text-crypto-blue transition-colors">
                        {crypto.name}
                      </div>
                      <div className="text-sm text-gray-400 uppercase font-semibold">
                        {crypto.symbol}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-5 px-3 text-right">
                  <span className="text-lg font-bold text-white">
                    {formatPrice(crypto.current_price)}
                  </span>
                </td>
                <td className="py-5 px-3 text-right">
                  <span className={`text-lg font-bold ${
                    crypto.price_change_percentage_24h >= 0 
                      ? 'text-crypto-green' 
                      : 'text-crypto-red'
                  }`}>
                    {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                    {crypto.price_change_percentage_24h?.toFixed(2)}%
                  </span>
                </td>
                <td className="py-5 px-3 text-right">
                  <span className="text-lg font-bold text-white">
                    {formatMarketCap(crypto.market_cap)}
                  </span>
                </td>
                <td className="py-5 px-3 text-right">
                  <span className="text-lg font-bold text-white">
                    {formatVolume(crypto.total_volume)}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 pt-6 border-t border-crypto-light"
      >
        <div className="flex justify-between items-center text-sm text-gray-400">
          <span className="font-medium">Showing {data.length} cryptocurrencies</span>
          <span className="font-medium">Data provided by CoinGecko</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default CryptoTable