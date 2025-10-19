# Cryptocurrency Dashboard

Dashboard web interaktif untuk memantau harga cryptocurrency menggunakan React + Vite + TailwindCSS + Chart.js.

## 🚀 Fitur

- 📊 **Kartu KPI**: Menampilkan nama coin, harga saat ini, market cap, dan perubahan harga 24 jam untuk top 4 cryptocurrency
- 📈 **Grafik Tren**: Line chart 7 hari terakhir untuk cryptocurrency yang dipilih
- 📋 **Tabel Interaktif**: Daftar top 10 cryptocurrency dengan sorting dan kolom Rank, Name, Symbol, Price, Market Cap, Volume
- 🎨 **Tema Dark Modern**: Desain modern dengan tema gelap menggunakan TailwindCSS
- 📱 **Responsive Design**: Optimized untuk desktop dan mobile
- ⚡ **Real-time Data**: Auto-refresh data setiap 60 detik dari CoinGecko API
- ✨ **Animasi Smooth**: Animasi menggunakan Framer Motion
- 🔄 **Loading States**: Loading spinner saat fetch data

## 🛠️ Teknologi yang Digunakan

- **React 18** - UI Framework dengan hooks
- **Vite** - Build tool yang cepat
- **TailwindCSS** - Utility-first CSS framework
- **Chart.js** - Library grafik interaktif
- **Framer Motion** - Library animasi
- **Axios** - HTTP client untuk API calls
- **CoinGecko API** - Data cryptocurrency real-time

## 📦 Instalasi

1. **Clone atau download proyek ini**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Jalankan aplikasi:**
   ```bash
   npm run dev
   ```

4. **Akses di browser:**
   ```
   http://localhost:3000
   ```

## 📁 Struktur Komponen

```
src/
├── components/
│   ├── Dashboard.jsx      # Komponen utama dashboard
│   ├── CryptoCard.jsx     # Kartu KPI cryptocurrency
│   ├── PriceChart.jsx     # Grafik tren harga
│   └── CryptoTable.jsx    # Tabel data cryptocurrency
├── App.jsx                # Root component
├── main.jsx               # Entry point
└── index.css              # TailwindCSS styles
```

## 🔌 API Endpoints

Aplikasi menggunakan CoinGecko API:
- **Markets Data**: `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd`
- **Price History**: `https://api.coingecko.com/api/v3/coins/{id}/market_chart?vs_currency=usd&days=7&interval=daily`

## 🎨 Customization

### Mengubah Warna Tema
Edit file `tailwind.config.js` untuk mengubah warna custom:

```javascript
colors: {
  'crypto-dark': '#0a0a0a',
  'crypto-gray': '#1a1a1a',
  'crypto-light': '#2a2a2a',
  'crypto-green': '#00ff88',
  'crypto-red': '#ff4444',
  'crypto-blue': '#00aaff',
  'crypto-purple': '#aa44ff',
}
```

### Mengubah Interval Refresh
Edit file `Dashboard.jsx` pada useEffect:

```javascript
const interval = setInterval(() => {
  fetchCryptoData();
}, 60000); // Ubah 60000 (60 detik) sesuai kebutuhan
```

## 📱 Responsive Design

Dashboard ini fully responsive dengan breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## ⚡ Performance Features

- **Vite**: Build tool yang sangat cepat
- **Code Splitting**: Automatic code splitting dengan Vite
- **Tree Shaking**: Unused code elimination
- **Hot Module Replacement**: Instant updates saat development

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 Lisensi

MIT License - bebas digunakan untuk proyek personal maupun komersial.

## 🤝 Contributing

Pull requests dan suggestions sangat diterima! Untuk perubahan besar, silakan buka issue terlebih dahulu untuk mendiskusikan perubahan yang ingin Anda buat.