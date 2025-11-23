import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SplashAudio from './SplashAudio';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait" onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          className="fixed inset-0 w-full h-full bg-black z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <SplashAudio defaultAudioUrl="/assets/laile-ou-la-cuisse-theme.mp3" />

          {/* Image élégante de restaurant */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80")',
            }}
          >
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
          </div>

          {/* Contenu */}
          <motion.div
            className="relative h-full flex items-center justify-center text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <div className="px-4">
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 1 }}
              >
                {t('splash.title')}
              </motion.h1>
              <motion.div
                className="space-y-4 text-white/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.5 }}
              >
                <p className="text-xl md:text-2xl">
                  {t('splash.subtitle')}
                </p>
                <div className="flex items-center justify-center space-x-4 text-lg">
                  <span>{t('nav.restaurants')}</span>
                  <span>•</span>
                  <span>{t('nav.deals')}</span>
                  <span>•</span>
                  <span>{t('nav.blog')}</span>
                  <span>•</span>
                  <span>{t('nav.contact')}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}