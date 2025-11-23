export const getDayOfWeek = (): string => {
  return new Date().toLocaleDateString('fr-FR', { weekday: 'long' }).toLowerCase();
};

export const formatTime = (time: string): string => {
  if (!time || time === 'Fermé') return time;
  return time.replace('.', ':').padStart(5, '0');
};