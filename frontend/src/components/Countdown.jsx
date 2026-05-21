import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const WEDDING = new Date("2025-09-03T17:00:00-04:00").getTime();

function calc() {
  const diff = Math.max(0, WEDDING - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

export default function Countdown() {
  const [t, setT] = useState(calc());
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { label: "Days", val: t.d },
    { label: "Hours", val: t.h },
    { label: "Minutes", val: t.m },
    { label: "Seconds", val: t.s },
  ];

  const passed = t.d + t.h + t.m + t.s === 0;

  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="countdown-section">
      <div className="max-w-4xl mx-auto text-center">
        <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-3" /> Counting the moments <span className="hair-rule-h ml-3" />
        </p>
        <h2 className="mt-6 font-serif-lux text-4xl sm:text-5xl text-[#2A2522]">
          Until <span className="font-script text-[#B8962E]">the third of September</span>
        </h2>

        {passed ? (
          <p className="mt-10 font-script text-4xl text-[#B8962E]" data-testid="countdown-complete">
            Today, we begin forever.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-4 gap-3 sm:gap-8">
            {blocks.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12 }}
                className="glass rounded-xl py-7 sm:py-10 px-2"
                data-testid={`countdown-${b.label.toLowerCase()}`}
              >
                <div className="font-serif-lux text-4xl sm:text-6xl text-[#2A2522] tabular-nums">
                  {String(b.val).padStart(2, "0")}
                </div>
                <div className="mt-2 sm:mt-3 tracking-luxe-sm text-[9px] sm:text-[10px] uppercase text-[#5b5046]">
                  {b.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
