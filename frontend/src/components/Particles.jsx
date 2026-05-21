import { useMemo } from "react";
import { motion } from "framer-motion";

export default function Particles() {
  const items = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 32; i++) {
      arr.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 1.5 + Math.random() * 4,
        dur: 12 + Math.random() * 18,
        delay: Math.random() * 8,
        gold: Math.random() > 0.4,
      });
    }
    return arr;
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30" aria-hidden data-testid="particles">
      {items.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.gold ? "rgba(212,175,55,0.85)" : "rgba(247,231,206,0.7)",
            boxShadow: p.gold ? "0 0 8px rgba(212,175,55,0.55)" : "0 0 6px rgba(247,231,206,0.5)",
            filter: "blur(0.2px)",
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, 20, -20, 0],
            opacity: [0, 0.9, 0],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
