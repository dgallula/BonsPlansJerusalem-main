import { useEffect, useRef, useState } from 'react';

interface SplashAudioProps {
  onLoad?: () => void;
  customAudioUrl?: string;
}

export default function SplashAudio({ onLoad, customAudioUrl }: SplashAudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioSource, setAudioSource] = useState<string>('https://cdn.pixabay.com/download/audio/2023/03/06/audio_b86b9c6425.mp3');

  useEffect(() => {
    // Handle custom audio file upload
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'audio/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    fileInput.addEventListener('change', (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        const objectUrl = URL.createObjectURL(file);
        setAudioSource(objectUrl);
        
        // Clean up the old object URL when component unmounts
        return () => URL.revokeObjectURL(objectUrl);
      }
    });

    // Clean up the file input when component unmounts
    return () => {
      document.body.removeChild(fileInput);
    };
  }, []);

  useEffect(() => {
    if (customAudioUrl) {
      setAudioSource(customAudioUrl);
    }
  }, [customAudioUrl]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            onLoad?.();
          })
          .catch(error => {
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
              audioRef.current.currentTime = 0;
            }
          }
        }, 100);
      }
    };
  }, [onLoad, audioSource]);

  const handleCustomAudioClick = () => {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSource}
        loop
        preload="auto"
      />
      <button
        onClick={handleCustomAudioClick}
        className="fixed top-4 right-4 z-50 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm transition-all"
      >
        Changer la musique
      </button>
    </>
  );
}