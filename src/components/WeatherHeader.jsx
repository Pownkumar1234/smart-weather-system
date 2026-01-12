import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { MdLocationOn } from 'react-icons/md';

const WeatherHeader = ({ weather }) => {
    if (!weather) return null;

    const { name, main, weather: conditions } = weather;
    const temp = Math.round(main.temp);
    const condition = conditions[0]?.main;
    const description = conditions[0]?.description;
    const iconCode = conditions[0]?.icon;

    const dateStr = format(new Date(), 'EEEE, d MMMM');

    return (
        <div className="flex flex-col items-center text-white mb-8">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-lg opacity-80 mb-2"
            >
                <MdLocationOn />
                <span>{name}</span>
            </motion.div>

            <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-8xl font-thin tracking-tighter"
            >
                {temp}°
            </motion.h1>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-medium capitalize mt-2 flex items-center gap-3"
            >
                <img
                    src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
                    alt={description}
                    className="w-12 h-12"
                />
                {description}
            </motion.div>

            <p className="opacity-70 mt-1">{dateStr} • Feels like {Math.round(main.feels_like)}°</p>
        </div>
    );
};

export default WeatherHeader;
