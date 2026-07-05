import { useEffect, useState } from 'react';

export default function AnimatedNumber({ value, duration = 1200, decimals = 0, delay = 0 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const startTime = performance.now();
      const startVal = 0;
      const endVal = Number(value);

      function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentVal = startVal + (endVal - startVal) * eased;
        setDisplay(currentVal);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      }

      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, duration, delay]);

  return <>{display.toFixed(decimals)}</>;
}
