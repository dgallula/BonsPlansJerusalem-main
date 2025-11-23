import { useState, useEffect } from 'react';

export function useSplashTransition(isAudioLoaded: boolean, onComplete: () => void) {
  const [isStartingTransition, setIsStartingTransition] = useState(false);

  useEffect(() => {
    if (!isAudioLoaded) return;

    const timer = setTimeout(() => {
      setIsStartingTransition(true);
    }, 8000); // Réduit à 8 secondes

    return () => clearTimeout(timer);
  }, [isAudioLoaded]);

  useEffect(() => {
    if (isStartingTransition) {
      const transitionTimer = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(transitionTimer);
    }
  }, [isStartingTransition, onComplete]);

  return { isStartingTransition };
}