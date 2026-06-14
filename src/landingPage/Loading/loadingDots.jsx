import { useState, useEffect } from 'react';

const LoadingDots = (maxDots = 3, interval = 1000, char = '.') => {
  const [dots, setDots] = useState(char);
  useEffect(() => {
    const increment = setInterval(() => {
      setDots((prevDots) => {
        if (prevDots.length < maxDots) return prevDots + char;
        return char;
      });
    }, interval);
    return () => clearInterval(increment);
  }, [interval, maxDots, char]);
  return dots;
};

export default LoadingDots;
