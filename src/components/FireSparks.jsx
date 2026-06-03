import { useEffect, useRef } from 'react';

export default function FireSparks() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // @ts-ignore
    const sparks = [];
    const colors = ['#ff4500', '#ff6a00', '#ff8c00', '#ffd700', '#ff2200', '#ffaa00'];

    const createSpark = () => {
      const spark = document.createElement('div');
      const size = Math.random() * 4 + 2;
      const left = Math.random() * 100;
      const duration = Math.random() * 4 + 3;
      const delay = Math.random() * 2;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const drift = (Math.random() - 0.5) * 80;

      spark.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}80;
        left: ${left}%;
        bottom: -10px;
        pointer-events: none;
        z-index: 0;
        animation: sparkRise ${duration}s ease-out ${delay}s forwards;
        --drift: ${drift}px;
      `;

      // @ts-ignore
      container.appendChild(spark);
      sparks.push(spark);

      setTimeout(() => {
        if (spark.parentNode) spark.parentNode.removeChild(spark);
        // @ts-ignore
        const idx = sparks.indexOf(spark);
        // @ts-ignore
        if (idx > -1) sparks.splice(idx, 1);
      }, (duration + delay) * 1000);
    };

    const interval = setInterval(createSpark, 300);
    // Seed initial sparks
    for (let i = 0; i < 8; i++) setTimeout(createSpark, i * 150);

    return () => {
      clearInterval(interval);
      // @ts-ignore
      sparks.forEach(s => { if (s.parentNode) s.parentNode.removeChild(s); });
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes sparkRise {
          0%   { transform: translateX(0) translateY(0) scale(1); opacity: 1; }
          50%  { transform: translateX(calc(var(--drift) * 0.5)) translateY(-50vh) scale(0.8); opacity: 0.8; }
          100% { transform: translateX(var(--drift)) translateY(-100vh) scale(0.2); opacity: 0; }
        }
      `}</style>
      <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }} />
    </>
  );
}