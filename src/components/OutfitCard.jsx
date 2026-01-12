import Card from './Card';
import { motion } from 'framer-motion';

const getOutfit = (temp) => {
    if (temp < 10) return { title: "Heavy Coat", emoji: "🧥" };
    if (temp < 18) return { title: "Jacket", emoji: "🧥" };
    if (temp < 25) return { title: "T-shirt", emoji: "👕" };
    return { title: "Shorts & Tank", emoji: "🎽" };
};

const OutfitCard = ({ temp }) => {
    const { title, emoji } = getOutfit(temp);

    return (
        <Card className="flex items-center gap-4" delay={0.2}>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl"
            >
                {emoji}
            </motion.div>
            <div>
                <h4 className="text-white/70 text-xs uppercase tracking-wide">Wear this</h4>
                <p className="text-white font-medium text-lg">{title}</p>
            </div>
        </Card>
    );
};

export default OutfitCard;
