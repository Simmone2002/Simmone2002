import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Subtle jharokha / arch SVG framing — modern, minimal */
function Jharokha({ className = "", color = "#D4AF37" }) {
  return (
    <svg viewBox="0 0 240 360" className={className} fill="none" stroke={color} strokeWidth="0.8" aria-hidden>
      <path d="M10 350 V 130 Q 10 10 120 10 Q 230 10 230 130 V 350" opacity="0.55" />
      <path d="M30 350 V 140 Q 30 30 120 30 Q 210 30 210 140 V 350" opacity="0.35" />
      <circle cx="120" cy="22" r="2.2" fill={color} />
    </svg>
  );
}

export default function ReceptionHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const bgBlur = useTransform(scrollYProgress, [0, 0.6, 1], ["blur(0px)", "blur(2px)", "blur(6px)"]);
  const veil = useTransform(scrollYProgress, [0, 1], [0.35, 0.7]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const stagger = {
    hidden: { opacity: 0, y: 28 },
    show: (i = 0) => ({
      opacity: 1, y: 0,
      transition: { duration: 1.4, delay: 0.25 + i * 0.22, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden" data-testid="hero-section">
      {/* Royal Ambassador venue parallax */}
      <motion.div style={{ y: bgY, scale: bgScale, filter: bgBlur }} className="absolute inset-0 -top-10 -bottom-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://customer-assets.emergentagent.com/job_golden-union/artifacts/7h885ohh_Royal%20Ambasador.jpg')",
          }}
        />
        {/* Warm cinematic veils */}
        <motion.div style={{ opacity: veil }} className="absolute inset-0 bg-gradient-to-b from-[#FDFCF9]/30 via-[#3a2820]/15 to-[#FDFCF9]" />
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at center, rgba(212,175,55,0.10), rgba(0,0,0,0) 60%), linear-gradient(180deg, rgba(58,40,20,0.18), rgba(58,40,20,0.0) 30%, rgba(253,252,249,0.0) 60%, rgba(253,252,249,0.85))",
        }} />
      </motion.div>

      {/* Subtle jharokha arches */}
      <Jharokha className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 w-32 h-auto opacity-60" />
      <Jharokha className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 w-32 h-auto opacity-60" />

      <motion.div style={{ y: textY }} className="relative z-10 pt-24 sm:pt-32 pb-24 px-6 text-center">
        <motion.p variants={stagger} initial="hidden" animate="show" custom={0} className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-3" /> The Wedding Reception <span className="hair-rule-h ml-3" />
        </motion.p>

        {/* Urdu-inspired accent (decorative) */}
        <motion.p variants={stagger} initial="hidden" animate="show" custom={1}
          className="mt-6 text-[#B8962E]/85"
          style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(28px, 4vw, 40px)" }}
          aria-hidden
        >
          سِمونی &amp; کامِل
        </motion.p>

        <motion.h1
          variants={stagger} initial="hidden" animate="show" custom={2}
          className="mt-4 font-serif-lux text-[#2A2522] text-5xl sm:text-7xl lg:text-[120px] leading-[0.98]"
          style={{ letterSpacing: "0.16em" }}
        >
          S I M M O N E
        </motion.h1>

        <motion.div variants={stagger} initial="hidden" animate="show" custom={3} className="my-3 sm:my-5 flex items-center justify-center gap-5">
          <span className="hair-rule-h" />
          <span className="font-script text-[#B8962E] text-5xl sm:text-6xl leading-none">&amp;</span>
          <span className="hair-rule-h" />
        </motion.div>

        <motion.h1
          variants={stagger} initial="hidden" animate="show" custom={4}
          className="font-serif-lux text-[#2A2522] text-5xl sm:text-7xl lg:text-[120px] leading-[0.98]"
          style={{ letterSpacing: "0.16em" }}
        >
          K A A M I L
        </motion.h1>

        <motion.p
          variants={stagger} initial="hidden" animate="show" custom={5}
          className="mt-10 font-script text-[#B8962E] text-4xl sm:text-5xl"
        >
          are getting married
        </motion.p>

        <motion.div variants={stagger} initial="hidden" animate="show" custom={6} className="mt-12 flex flex-col items-center gap-4">
          <div className="flex items-baseline gap-6 font-serif-lux text-[#2A2522]">
            <span className="text-2xl sm:text-3xl">03</span>
            <span className="text-xs tracking-luxe text-[#5b5046] uppercase">·  September  ·</span>
            <span className="text-2xl sm:text-3xl">2026</span>
          </div>
          <p className="font-serif-lux italic text-[14px] sm:text-base text-[#5b5046]">
            Royal Ambassador Event Centre &nbsp;·&nbsp; Caledon, Ontario
          </p>
          <div className="hair-rule mt-4" />
          <p className="font-serif-lux italic text-[12px] text-[#5b5046]/80 mt-1">scroll gently</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
