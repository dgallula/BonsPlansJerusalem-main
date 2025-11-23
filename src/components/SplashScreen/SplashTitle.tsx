import { motion } from 'framer-motion';

export default function SplashTitle() {
  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 0.5 }}
    >
      <div className="text-center text-white px-4 max-w-[90vw] sm:max-w-[80vw] md:max-w-[70vw]">
        <motion.h1 
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 1 }}
        >
          <span className="block sm:inline">Bons</span>{' '}
          <span className="block sm:inline">Plans</span>{' '}
          <span className="block sm:inline">Jerusalem</span>
        </motion.h1>
      </div>
    </motion.div>
  );
}