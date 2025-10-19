import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { motion } from 'framer-motion'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const PriceChart = ({ data, cryptoName, loading }) => {
  if (loading || !data || data.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-400">Loading chart data...</p>
        </motion.div>
      </div>
    )
  }

  // Process data for chart
  const chartData = {
    labels: data.map((_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - index))
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }),
    datasets: [
      {
        label: `${cryptoName} Price (USD)`,
        data: data.map(([timestamp, price]) => price),
        borderColor: '#00aaff',
        backgroundColor: 'rgba(0, 170, 255, 0.1)',
        borderWidth: 4,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#00aaff',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 3,
        pointRadius: 8,
        pointHoverRadius: 12,
        pointHoverBackgroundColor: '#00aaff',
        pointHoverBorderColor: '#ffffff',
        pointHoverBorderWidth: 4,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1a1a1a',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#2a2a2a',
        borderWidth: 2,
        cornerRadius: 12,
        displayColors: false,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          title: function(context) {
            return context[0].label
          },
          label: function(context) {
            return `Price: $${context.parsed.y.toLocaleString()}`
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: '#2a2a2a',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 12,
            weight: '500'
          },
        },
      },
      y: {
        grid: {
          color: '#2a2a2a',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 12,
            weight: '500'
          },
          callback: function(value) {
            return '$' + value.toLocaleString()
          },
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    elements: {
      point: {
        hoverBackgroundColor: '#00aaff',
      },
    },
  }

  // Calculate price change
  const firstPrice = data[0]?.[1]
  const lastPrice = data[data.length - 1]?.[1]
  const priceChange = lastPrice - firstPrice
  const priceChangePercent = ((priceChange / firstPrice) * 100).toFixed(2)

  const maxPrice = Math.max(...data.map(([_, price]) => price))
  const minPrice = Math.min(...data.map(([_, price]) => price))

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      {/* Chart Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">
            7-Day Price Trend
          </h3>
          <p className="text-sm text-gray-400">
            {cryptoName} performance over the last week
          </p>
        </div>
        <div className="text-right">
          <motion.div 
            className={`text-2xl font-bold ${
              priceChange >= 0 ? 'text-crypto-green' : 'text-crypto-red'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            {priceChange >= 0 ? '+' : ''}{priceChangePercent}%
          </motion.div>
          <div className="text-sm text-gray-400">
            {priceChange >= 0 ? '+' : ''}${priceChange.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative h-80 mb-6">
        <Line data={chartData} options={options} />
      </div>

      {/* Chart Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid grid-cols-3 gap-6 pt-6 border-t border-crypto-light"
      >
        <div className="text-center">
          <div className="text-sm text-gray-400 font-medium mb-2">7-Day High</div>
          <div className="text-xl font-bold text-crypto-green">
            ${maxPrice.toLocaleString()}
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-400 font-medium mb-2">7-Day Low</div>
          <div className="text-xl font-bold text-crypto-red">
            ${minPrice.toLocaleString()}
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-400 font-medium mb-2">Current</div>
          <div className="text-xl font-bold text-white">
            ${lastPrice.toLocaleString()}
          </div>
        </div>
      </motion.div>

      {/* Price Range Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4"
      >
        <div className="text-xs text-gray-400 mb-2">Price Range</div>
        <div className="w-full bg-crypto-light rounded-full h-2">
          <div 
            className="h-2 rounded-full bg-gradient-to-r from-crypto-red to-crypto-green"
            style={{
              width: '100%'
            }}
          />
          <div 
            className="h-2 rounded-full bg-white -mt-2 w-1"
            style={{
              left: `${((lastPrice - minPrice) / (maxPrice - minPrice)) * 100}%`
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default PriceChart