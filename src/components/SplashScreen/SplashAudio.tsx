import { useEffect, useRef } from 'react';

interface SplashAudioProps {
  defaultAudioUrl: string;
}

export default function SplashAudio({ defaultAudioUrl }: SplashAudioProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Audio playback prevented:', error);
        });
      }
    }

    return () => {
      if (audioRef.current) {
        const fadeOut = setInterval(() => {
          if (audioRef.current && audioRef.current.volume > 0.02) {
            audioRef.current.volume -= 0.02;
          } else {
            clearInterval(fadeOut);
            if (audioRef.current) {
              audioRef.current.pause();
            }
          }
        }, 50);
      }
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src={defaultAudioUrl}
      loop
      preload="auto"
    />
  );
}