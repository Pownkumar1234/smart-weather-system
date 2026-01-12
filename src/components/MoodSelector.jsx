import { useState } from 'react';
import Card from './Card';
import { motion } from 'framer-motion';

const MOODS = [
    { id: 'happy', label: 'Happy', emoji: '😊', color: 'bg-yellow-400' },
    { id: 'lazy', label: 'Lazy', emoji: '😴', color: 'bg-indigo-400' },
    { id: 'energetic', label: 'Energetic', emoji: '⚡', color: 'bg-orange-400' },
    { id: 'sick', label: 'Sick', emoji: '🤒', color: 'bg-red-400' },
];

const SUGGESTIONS = {
    happy: "Perfect weather for a walk in the park!",
    lazy: "Stay cozy with a warm drink and a movie.",
    energetic: "Great time for a run or outdoor workout.",
    sick: "Stay hydrated and keep warm indoors.",
};

const MoodSelector = () => {
    const [activeMood, setActiveMood] = useState('happy');

    return (
        <Card className="flex flex-col gap-4" delay={0.1}>
            <h3 className="text-white/80 font-medium">How do you feel?</h3>

            <div className="flex justify-between gap-2 overflow-x-auto pb-2 noscroll">
                {MOODS.map((mood) => (
                    <motion.button
                        key={mood.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveMood(mood.id)}
                        className={`flex flex-col items-center p-3 rounded-2xl min-w-[70px] transition-all duration-300 ${activeMood === mood.id
                                ? 'bg-white/20 shadow-inner ring-2 ring-white/30'
                                : 'bg-white/5 hover:bg-white/10'
                            }`}
                    >
                        <span className="text-2xl mb-1">{mood.emoji}</span>
                        <span className="text-xs text-white/90">{mood.label}</span>
                    </motion.button>
                ))}
            </div>

            <motion.div
                key={activeMood}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/10 p-3 rounded-xl text-white/90 text-sm mt-1"
            >
                💡 <span className="italic">{SUGGESTIONS[activeMood]}</span>
            </motion.div>
        </Card>
    );
};

export default MoodSelector;
