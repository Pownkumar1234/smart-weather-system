import { useState, useEffect } from 'react';
import { useWeather } from './hooks/useWeather';
import WeatherHeader from './components/WeatherHeader';
import ComfortIndex from './components/ComfortIndex';
import MoodSelector from './components/MoodSelector';
import OutfitCard from './components/OutfitCard';
import HourlyTimeline from './components/HourlyTimeline';
import ForecastRow from './components/ForecastRow';
import SmartAlert from './components/SmartAlert';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const { weatherData, loading, error } = useWeather('Tiruvannamalai');
  const [bgGradient, setBgGradient] = useState('from-blue-400 to-blue-600');

  useEffect(() => {
    if (weatherData && weatherData.current) {
      const condition = weatherData.current.weather[0].main.toLowerCase();
      const isNight = weatherData.current.dt > weatherData.current.sys.sunset ||
        weatherData.current.dt < weatherData.current.sys.sunrise;

      if (isNight) {
        setBgGradient('from-[#0f172a] to-[#1e293b]'); // Dark Navy
      } else if (condition.includes('clear')) {
        setBgGradient('from-orange-400 to-yellow-300'); // Sunny
      } else if (condition.includes('cloud')) {
        setBgGradient('from-blue-300 to-gray-300'); // Cloudy
      } else if (condition.includes('rain') || condition.includes('drizzle')) {
        setBgGradient('from-blue-700 to-purple-600'); // Rainy
      } else {
        setBgGradient('from-blue-400 to-cyan-300'); // Default
      }
    }
  }, [weatherData]);

  return (
    <div className={`min-h-screen w-full bg-gradient-to-br ${bgGradient} p-4 sm:p-8 transition-colors duration-1000 overflow-x-hidden`}>
      <div className="max-w-md mx-auto relative z-10">
        <AnimatePresence>
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-[80vh] text-white"
            >
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </motion.div>
          ) : error ? (
            <div className="text-white text-center mt-20 p-4 bg-red-500/20 rounded-xl">
              Error: {error}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <WeatherHeader weather={weatherData.current} />

              <div className="grid grid-cols-1 gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <ComfortIndex
                    weather={weatherData.current}
                    airQuality={weatherData.airQuality}
                  />
                  <div className="flex flex-col gap-4">
                    <MoodSelector />
                    <OutfitCard temp={weatherData.current.main.temp} />
                  </div>
                </div>

                <HourlyTimeline forecast={weatherData.forecast} />
                <SmartAlert weather={weatherData.current} />
                <ForecastRow forecast={weatherData.forecast} />
              </div>

              <footer className="text-center text-white/40 text-xs mt-12 pb-4">
                WeatherSense • Designed for You
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ambient background particles (simple CSS/SVG) */}
      <div className="fixed inset-0 pointer-events-none opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>
    </div>
  );
}

export default App;
