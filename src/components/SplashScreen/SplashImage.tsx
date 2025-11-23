import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80',
  },
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80',
  }
];

export default function SplashImage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex(1);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0">
      {images.map((image, index) => (
        <motion.div
          key={image.url}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: currentIndex === index ? 1 : 0,
            scale: currentIndex === index ? 1 : 1.1
          }}
          transition={{ 
            duration: 1.5,
            ease: "easeInOut"
          }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${image.url}')`
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}