import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const WEDDING = new Date("2026-09-03T17:00:00-04:00").getTime();

function calc() {
  const diff = Math.max(0, WEDDING - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function Unit({ value, label, testid }) {
  return (
    <div className="flex flex-col items-center" data-testid={testid}>
      <div className="font-serif-lux text-5xl sm:text-7xl text-[#2A2522] tabular-nums leading-none">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-3 tracking-luxe-sm text-[9px] sm:text-[10px] uppercase text-[#5b5046]">
        {label}
      </div>
    </div>
  );
}

export default function Countdown() {
  const [t, setT] = useState(calc());
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const past = t.d + t.h + t.m + t.s === 0;

  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="countdown-section">
      <div className="max-w-4xl mx-auto text-center">
        <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-3" /> Counting the days <span className="hair-rule-h ml-3" />
        </p>
        <h2 className="mt-6 font-serif-lux text-3xl sm:text-5xl text-[#2A2522]">
          Until the third of <span className="font-script text-[#B8962E]">September</span>
        </h2>

        {past ? (
          <p className="mt-14 font-script text-4xl sm:text-5xl text-[#B8962E]" data-testid="countdown-complete">
            Today, we begin forever.
          </p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="mt-14 flex items-end justify-center gap-3 sm:gap-12 divide-x divide-[#E8E2D2]"
          >
            <div className="px-3 sm:px-6"><Unit value={t.d} label="Days"    testid="countdown-days" /></div>
            <div className="px-3 sm:px-6"><Unit value={t.h} label="Hours"   testid="countdown-hours" /></div>
            <div className="px-3 sm:px-6"><Unit value={t.m} label="Minutes" testid="countdown-minutes" /></div>
            <div className="px-3 sm:px-6"><Unit value={t.s} label="Seconds" testid="countdown-seconds" /></div>
          </motion.div>
        )}

        <div className="hair-rule mx-auto mt-12" />
      </div>
    </section>
  );
}
