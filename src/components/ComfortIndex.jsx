import Card from './Card';
import { motion } from 'framer-motion';

const ComfortIndex = ({ weather, airQuality }) => {
    if (!weather) return null;

    const { humidity } = weather.main;
    const { speed: windSpeed } = weather.wind;

    // Simple heuristic for "Comfort": 
    // 100 = perfect (20-25C, low humidity), 0 = terrible
    // This is a simplified calculation for demo
    const temp = weather.main.temp;
    let score = 100;

    if (temp < 15) score -= (15 - temp) * 2;
    if (temp > 25) score -= (temp - 25) * 2;
    if (humidity > 60) score -= (humidity - 60) * 0.5;
    if (windSpeed > 10) score -= (windSpeed - 10) * 2;
    if (airQuality && airQuality.main.aqi > 2) score -= 10;

    score = Math.max(0, Math.min(100, Math.round(score)));

    const getColor = (s) => {
        if (s >= 80) return '#4ade80'; // green
        if (s >= 50) return '#facc15'; // yellow
        return '#f87171'; // red
    };

    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (score / 100) * circumference;

    return (
        <Card className="flex flex-col items-center justify-center p-4">
            <h3 className="text-white/80 font-medium mb-4">Comfort Index</h3>
            <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="64"
                        cy="64"
                        r="40"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="8"
                        fill="transparent"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="64"
                        cy="64"
                        r="40"
                        stroke={getColor(score)}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-3xl font-bold">{score}</span>
                    <span className="text-xs opacity-60">/100</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 w-full text-sm text-white/70">
                <div className="flex flex-col items-center">
                    <span className="opacity-50">Humidity</span>
                    <span className="font-semibold text-white">{humidity}%</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="opacity-50">UV Index</span>
                    <span className="font-semibold text-white">Mod</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="opacity-50">Wind</span>
                    <span className="font-semibold text-white">{windSpeed} km/h</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="opacity-50">AQI</span>
                    <span className="font-semibold text-white">{airQuality?.main?.aqi || 1}</span>
                </div>
            </div>
        </Card>
    );
};

export default ComfortIndex;
