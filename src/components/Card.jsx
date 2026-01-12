import { motion } from 'framer-motion';

const Card = ({ children, className = '', delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className={`bg-glass backdrop-blur-md border border-glassBorder rounded-3xl p-6 shadow-xl text-white ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;
