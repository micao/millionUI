import { useState, useEffect } from 'react';

export default function () {
  const [scrollStatus, setScrollStatus] = useState({
    isMin: false,
    lastPosition: 0,
    isScrollingDown: false,
  });

  useEffect(() => {
    function updateScrollStatus() {
      const scrollY = typeof window.scrollY !== 'undefined'
        ? window.scrollY
        : window.pageYOffset;
      setScrollStatus(prevStatus => ({
        isMin: scrollY > 1,
        lastPosition: scrollY,
        isScrollingDown: scrollY > prevStatus.lastPosition && scrollY > 0,
      }));
    }

    window.addEventListener('scroll', updateScrollStatus);
    return () => window.removeEventListener('scroll', updateScrollStatus);
  });

  return scrollStatus;
}
