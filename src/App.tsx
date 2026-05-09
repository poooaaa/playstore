/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star, ExternalLink, AppWindow, Gamepad2, Loader2 } from 'lucide-react';

interface PlayItem {
  title: string;
  rating: string;
  image: string;
  url: string;
  developer: string;
}

interface DataResponse {
  apps: PlayItem[];
  games: PlayItem[];
}

export default function App() {
  const [data, setData] = useState<DataResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'apps' | 'games'>('apps');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/api/top-content')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
      })
      .then((data: DataResponse) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredItems = data 
    ? data[activeTab].filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.developer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="w-12 h-12 text-blue-600 mb-4" />
        </motion.div>
        <p className="text-slate-600 font-medium animate-pulse">Memuat aplikasi dan game...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-red-100">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <AppWindow className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Oops! Terjadi kesalahan</h2>
          <p className="text-slate-500 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <AppWindow className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
              PlayView Pro
            </h1>
          </div>

          <div className="relative group max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text"
              placeholder={`Cari dari ${data ? data[activeTab].length : '...'} item...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all outline-none text-sm"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex p-1 bg-slate-200/50 rounded-2xl w-fit mb-8 border border-slate-200">
          <button
            onClick={() => setActiveTab('apps')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              activeTab === 'apps' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <AppWindow className="w-4 h-4" />
            Aplikasi
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'apps' ? 'bg-blue-50' : 'bg-slate-200'}`}>
              {data?.apps.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              activeTab === 'games' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            Game
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'games' ? 'bg-blue-50' : 'bg-slate-200'}`}>
              {data?.games.length}
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.url}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.5) }}
                className="group bg-white rounded-3xl p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-slate-100">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-white/95 backdrop-blur shadow-sm px-2 py-1 rounded-lg flex items-center gap-1.5 border border-slate-100">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-slate-700">{item.rating}</span>
                  </div>
                </div>

                <div className="space-y-1 mb-4">
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium line-clamp-1 uppercase tracking-wider">
                    {item.developer}
                  </p>
                </div>

                <a 
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 bg-slate-50 text-slate-600 rounded-xl text-sm font-semibold group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  Play Store
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 font-medium">Tidak ada item yang ditemukan untuk "{searchQuery}"</p>
          </div>
        )}
      </main>
      
      <footer className="max-w-7xl mx-auto p-12 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-sm">
          Menampilkan {filteredItems.length} {activeTab === 'apps' ? 'aplikasi' : 'game'} terpopuler
        </p>
      </footer>
    </div>
  );
}

