import { useEffect, useState } from "react";

const Counter = ({
  target,
  duration = 1200,   // animation duration (ms)
  decimals = 0,      // number of decimal places
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = start + progress * (target - start);

      setCount(value);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);

    return () => setCount(0); // cleanup
  }, [target, duration]);

  return <span>{count.toFixed(decimals)}</span>;
};

export default Counter;


