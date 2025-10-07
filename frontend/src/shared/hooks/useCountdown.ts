import { useEffect, useState } from 'react';

export function useCountdown(endDate: Date) {
  const [timeRemaining, setTimeRemaining] = useState(
    endDate.getTime() - new Date().getTime(),
  );
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining(endDate.getTime() - new Date().getTime());
    }, 10000);
    return () => clearInterval(interval);
  }, [endDate]);
  return {
    days: Math.floor(timeRemaining / (1000 * 60 * 60 * 24)),
    hours: Math.floor(
      (timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    ),
    minutes: Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60)),
  };
}
