import { useEffect, useState } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
}

export function SparkleEffect() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    let sparkleId = 0;

    const createSparkle = (x: number, y: number) => {
      const newSparkle: Sparkle = {
        id: sparkleId++,
        x,
        y,
        size: Math.random() * 8 + 4,
        duration: Math.random() * 400 + 600,
      };

      setSparkles((prev) => [...prev, newSparkle]);

      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
      }, newSparkle.duration);
    };

    let lastTime = 0;
    const throttleDelay = 50; // Create sparkle every 50ms

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime >= throttleDelay) {
        createSparkle(e.clientX, e.clientY);
        lastTime = now;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTime >= throttleDelay && e.touches[0]) {
        createSparkle(e.touches[0].clientX, e.touches[0].clientY);
        lastTime = now;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute animate-sparkle"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            width: sparkle.size,
            height: sparkle.size,
            animation: `sparkle ${sparkle.duration}ms ease-out forwards`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
            <path
              d="M12 0L13.5 8.5L22 10L13.5 11.5L12 20L10.5 11.5L2 10L10.5 8.5L12 0Z"
              fill="url(#gold-gradient)"
              className="drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]"
            />
            <defs>
              <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFD700" />
                <stop offset="50%" stopColor="#FDB931" />
                <stop offset="100%" stopColor="#C5A572" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}
    </div>
  );
}
