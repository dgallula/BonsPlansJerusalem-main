import { useState, useEffect } from 'react';

export function useAudioControl(defaultAudioUrl: string) {
  const [audioSource, setAudioSource] = useState<string>(defaultAudioUrl);

  useEffect(() => {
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
        return () => URL.revokeObjectURL(objectUrl);
      }
    });

    return () => {
      document.body.removeChild(fileInput);
    };
  }, []);

  const handleCustomAudioClick = () => {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  return { audioSource, handleCustomAudioClick };
}