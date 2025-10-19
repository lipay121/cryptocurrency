import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import CryptoCard from './CryptoCard'
import PriceChart from './PriceChart'
import CryptoTable from './CryptoTable'

const Dashboard = () => {
  const [cryptoData, setCryptoData] = useState([])
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin')
  const [priceHistory, setPriceHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // Fetch top cryptocurrencies data
  const fetchCryptoData = async () => {
    try {
      setLoading(true)
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false'
      )
      setCryptoData(response.data)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Error fetching crypto data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Fetch price history for selected crypto
  const fetchPriceHistory = async (cryptoId) => {
    try {
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/coins/${cryptoId}/market_chart?vs_currency=usd&days=7&interval=daily`
      )
      setPriceHistory(response.data.prices)
    } catch (error) {
      console.error('Error fetching price history:', error)
    }
  }

  useEffect(() => {
    fetchCryptoData()
  }, [])

  useEffect(() => {
    if (selectedCrypto) {
      fetchPriceHistory(selectedCrypto)
    }
  }, [selectedCrypto])

  // Auto refresh every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchCryptoData()
      if (selectedCrypto) {
        fetchPriceHistory(selectedCrypto)
      }
    }, 60000)

    return () => clearInterval(interval)
  }, [selectedCrypto])

  const handleCryptoChange = (e) => {
    setSelectedCrypto(e.target.value)
  }

  const handleRefresh = () => {
    fetchCryptoData()
    if (selectedCrypto) {
      fetchPriceHistory(selectedCrypto)
    }
  }

  const selectedCryptoData = cryptoData.find(crypto => crypto.id === selectedCrypto)

  if (loading && cryptoData.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="loading-spinner mx-auto mb-6"></div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-300"
          >
            Loading cryptocurrency data...
          </motion.p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-crypto-dark">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold gradient-text mb-4">
            Cryptocurrency Dashboard
          </h1>
          <p className="text-xl text-gray-400 mb-2">
            Real-time cryptocurrency market data
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
            <button
              onClick={handleRefresh}
              className="btn-secondary text-sm py-2 px-4"
              disabled={loading}
            >
              {loading ? '🔄 Refreshing...' : '🔄 Refresh'}
            </button>
          </div>
        </motion.div>

        {/* Crypto Selection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <div className="max-w-md mx-auto">
            <label className="block text-lg font-semibold text-gray-300 mb-3">
              Select Cryptocurrency for Chart:
            </label>
            <select
              value={selectedCrypto}
              onChange={handleCryptoChange}
              className="w-full bg-crypto-gray border border-crypto-light rounded-xl px-6 py-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-crypto-blue focus:border-transparent transition-all duration-300"
            >
              {cryptoData.map((crypto) => (
                <option key={crypto.id} value={crypto.id}>
                  {crypto.name} ({crypto.symbol.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {cryptoData.slice(0, 4).map((crypto, index) => (
            <CryptoCard 
              key={crypto.id} 
              crypto={crypto} 
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* Chart and Table */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Price Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="card p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              {selectedCryptoData?.name} Price Trend (7 Days)
            </h2>
            <PriceChart 
              data={priceHistory} 
              cryptoName={selectedCryptoData?.name}
              loading={loading}
            />
          </motion.div>

          {/* Crypto Table */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="card p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Top 10 Cryptocurrencies
            </h2>
            <CryptoTable data={cryptoData} loading={loading} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard