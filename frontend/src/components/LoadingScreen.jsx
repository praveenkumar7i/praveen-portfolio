import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing Rings */}
        <motion.div
          className="absolute inset-0 rounded-full border-t-2 border-purple-500 w-24 h-24"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-b-2 border-blue-500 w-24 h-24"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-l-2 border-pink-500 w-24 h-24"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />

        {/* Inner Core */}
        <div className="w-24 h-24 flex items-center justify-center">
          <motion.div
            className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
        
        <motion.p
          className="mt-8 text-sm tracking-widest text-gray-400 uppercase font-medium"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          Loading Portfolio
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
