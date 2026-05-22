import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

/**
 * Minimalist modern envelope.
 * Single clean cream rectangle + one top triangular flap.
 * Wax seal perfectly centered on the geometric center where the flap tip meets the body.
 * Smooth, elegant open animation.
 */
export default function Envelope({ onOpen }) {
  const [stage, setStage] = useState("idle"); // idle -> opening -> done

  const trigger = () => {
    if (stage !== "idle") return;
    setStage("opening");
    setTimeout(() => {
      setStage("done");
      onOpen?.();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.section
          key="envelope-scene"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
          data-testid="envelope-scene"
        >
          {/* Cinematic golden-hour backdrop */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=85&w=2400&auto=format&fit=crop')",
                filter: "saturate(1.05) brightness(0.92) blur(10px)",
                transform: "scale(1.18)",
              }}
              animate={{ scale: [1.18, 1.22, 1.18] }}
              transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF9]/55 via-[#3a2820]/12 to-[#FDFCF9]/80" />
            <div className="absolute inset-0" style={{
              background:
                "radial-gradient(ellipse 65% 55% at center, rgba(255,225,170,0.18), rgba(0,0,0,0) 72%)",
            }} />
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${(i * 53) % 100}%`,
                  top: `${(i * 37) % 100}%`,
                  width: 3 + (i % 4) * 2,
                  height: 3 + (i % 4) * 2,
                  background:
                    "radial-gradient(circle, rgba(247,231,206,0.9), rgba(212,175,55,0) 70%)",
                  filter: "blur(3px)",
                }}
                animate={{ y: [0, -28, 0], opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 8 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: i * 0.18 }}
              />
            ))}
          </div>

          {/* Centerpiece */}
          <div className="relative z-10 px-6 text-center select-none w-full">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: stage === "opening" ? 0 : 1, y: 0 }}
              transition={{ duration: 1.3, delay: 0.2 }}
              className="mb-8 tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase"
            >
              <span className="hair-rule-h mr-4" />
              The Wedding Of
              <span className="hair-rule-h ml-4" />
            </motion.p>

            {/* ENVELOPE */}
            <motion.button
              onClick={trigger}
              whileHover={stage === "idle" ? { scale: 1.012 } : {}}
              whileTap={stage === "idle" ? { scale: 0.988 } : {}}
              animate={
                stage === "opening"
                  ? { y: 24, scale: 1.04, opacity: 0 }
                  : { y: [0, -3, 0] }
              }
              transition={
                stage === "opening"
                  ? { duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative mx-auto block cursor-elegant"
              style={{
                width: "min(86vw, 440px)",
                aspectRatio: "1.5 / 1",
                perspective: "1400px",
              }}
              data-testid="envelope-button"
              aria-label="Open invitation"
            >
              {/* Body (inside paper) — minimal cream rectangle */}
              <div
                className="absolute inset-0 rounded-[3px] envelope-shadow"
                style={{
                  background:
                    "linear-gradient(180deg, #FDFAF1 0%, #F4ECD8 100%)",
                }}
              >
                {/* very subtle paper grain */}
                <div className="absolute inset-0 opacity-[0.18] rounded-[3px]" style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>\")",
                  mixBlendMode: "multiply",
                }} />
                {/* faint diagonal fold line (subtle, single) */}
                <svg viewBox="0 0 600 400" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-25">
                  <line x1="0" y1="0" x2="300" y2="200" stroke="#B8962E" strokeWidth="0.5" />
                  <line x1="600" y1="0" x2="300" y2="200" stroke="#B8962E" strokeWidth="0.5" />
                </svg>
              </div>

              {/* TOP TRIANGLE FLAP (animated) — opens upward, rotateX */}
              <motion.div
                className="absolute inset-0"
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                animate={{ rotateX: stage === "opening" ? -176 : 0 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* The actual triangular flap shape */}
                <div
                  className="absolute inset-0 rounded-[3px]"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 66%)",
                    background:
                      "linear-gradient(180deg, #FBF5E5 0%, #F0E4C6 60%, #E5D4A6 100%)",
                    boxShadow:
                      "0 20px 28px -22px rgba(58,40,20,0.35), inset 0 1px 0 rgba(255,255,255,0.5)",
                  }}
                />
                {/* hairline along the fold tip — subtle */}
                <svg viewBox="0 0 600 400" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
                  <line x1="0" y1="0" x2="300" y2="264" stroke="#B8962E" strokeWidth="0.5" />
                  <line x1="600" y1="0" x2="300" y2="264" stroke="#B8962E" strokeWidth="0.5" />
                </svg>
              </motion.div>

              {/* WAX SEAL — perfectly centered (geometric center of the envelope).
                  Sits ON the body so when the flap rotates away it stays. */}
              <motion.div
                className="absolute left-1/2 top-1/2 pointer-events-none"
                style={{ x: "-50%", y: "-50%" }}
                animate={
                  stage === "opening"
                    ? { opacity: 0, scale: 0.85 }
                    : { scale: [1, 1.05, 1] }
                }
                transition={
                  stage === "opening"
                    ? { duration: 0.45, ease: "easeOut" }
                    : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <div
                  className="relative w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 32% 30%, #E8C57A 0%, #C29A3F 42%, #8A6A20 100%)",
                    boxShadow:
                      "inset 0 -4px 8px rgba(0,0,0,0.32), inset 0 3px 5px rgba(255,235,180,0.55), 0 10px 22px -6px rgba(126,99,26,0.55)",
                  }}
                >
                  {/* inner hairline ring (embossed border) */}
                  <span
                    className="absolute rounded-full"
                    style={{
                      inset: 6,
                      boxShadow:
                        "inset 0 0 0 1px rgba(255,235,180,0.45), inset 0 0 0 1.5px rgba(120,90,30,0.25)",
                    }}
                  />
                  {/* embossed S & K — perfectly centered via flex parent */}
                  <span
                    className="relative text-white/95"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 500,
                      fontSize: "17px",
                      letterSpacing: "0.05em",
                      lineHeight: 1,
                      textShadow:
                        "0 1px 0 rgba(120,90,30,0.55), 0 -1px 0 rgba(255,235,180,0.35)",
                    }}
                  >
                    S&nbsp;&amp;&nbsp;K
                  </span>
                </div>
              </motion.div>
            </motion.button>

            {/* CTA */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: stage === "opening" ? 0 : 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="mt-14 flex items-center justify-center gap-2 font-serif-lux italic text-[14px] sm:text-[15px] text-[#5b5046] tracking-wide"
            >
              <motion.span
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="font-script text-[#7A5A18] text-[26px] leading-none"
                style={{ textShadow: "0 1px 2px rgba(255,255,255,0.45)" }}
              >
                tap
              </motion.span>
              to open
            </motion.p>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
