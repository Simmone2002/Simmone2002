import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

/**
 * Realistic luxury envelope — symmetrical diamond fold (4 triangle flaps meeting at center),
 * with a gold wax seal "S & K". Cinematic open animation:
 *   t=0..1.2s : flap rotateX(-180deg)  (gold seal "breaks" as flap lifts)
 *   t=0.6..2.0s : whole envelope translateY + scale up, opacity → 0
 *   the underlying main scene is already mounted underneath, so it reveals naturally.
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

  // Paper texture as data URI (subtle speckle)
  const paperBg = {
    background:
      "linear-gradient(155deg, #FBF6EA 0%, #F4E9D2 60%, #ECDDBC 100%)",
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
          {/* Cinematic golden-hour lake backdrop */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=85&w=2400&auto=format&fit=crop')",
                filter: "saturate(1.05) brightness(0.92) blur(8px)",
                transform: "scale(1.15)",
              }}
              animate={{ scale: [1.15, 1.22, 1.15] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF9]/50 via-[#3a2820]/15 to-[#FDFCF9]/85" />
            {/* Candle-glow vignette */}
            <div className="absolute inset-0" style={{
              background: "radial-gradient(ellipse 60% 50% at center, rgba(255,219,158,0.18), rgba(0,0,0,0) 70%)",
            }} />
            {/* Floating light dust */}
            {Array.from({ length: 22 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${(i * 53) % 100}%`,
                  top: `${(i * 37) % 100}%`,
                  width: 3 + (i % 4) * 2.5,
                  height: 3 + (i % 4) * 2.5,
                  background:
                    "radial-gradient(circle, rgba(247,231,206,0.95), rgba(212,175,55,0.0) 70%)",
                  filter: "blur(3px)",
                }}
                animate={{ y: [0, -28, 0], opacity: [0.4, 0.95, 0.4] }}
                transition={{ duration: 7 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
              />
            ))}
          </div>

          {/* Centerpiece */}
          <div className="relative z-10 px-6 text-center select-none w-full">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: stage === "opening" ? 0 : 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.2 }}
              className="mb-7 tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase"
            >
              <span className="hair-rule-h mr-4" />
              The Wedding Of
              <span className="hair-rule-h ml-4" />
            </motion.p>

            <motion.button
              onClick={trigger}
              whileHover={stage === "idle" ? { scale: 1.015 } : {}}
              whileTap={stage === "idle" ? { scale: 0.985 } : {}}
              animate={
                stage === "opening"
                  ? { y: 30, scale: 1.06, opacity: 0 }
                  : { y: [0, -3, 0] }
              }
              transition={
                stage === "opening"
                  ? { duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative mx-auto cursor-elegant block envelope-shadow"
              style={{
                width: "min(90vw, 480px)",
                aspectRatio: "1.5 / 1",
                borderRadius: 4,
                overflow: "visible",
                perspective: "1200px",
              }}
              data-testid="envelope-button"
              aria-label="Open invitation"
            >
              {/* Back / inside (visible after flap opens) */}
              <div className="absolute inset-0 rounded-[4px] overflow-hidden" style={paperBg}>
                {/* paper grain */}
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>\")",
                  mixBlendMode: "multiply",
                }} />
                {/* X fold lines from corners to center */}
                <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                  <line x1="0" y1="0" x2="300" y2="200" stroke="rgba(140,110,40,0.18)" strokeWidth="0.6" />
                  <line x1="600" y1="0" x2="300" y2="200" stroke="rgba(140,110,40,0.18)" strokeWidth="0.6" />
                  <line x1="0" y1="400" x2="300" y2="200" stroke="rgba(140,110,40,0.22)" strokeWidth="0.6" />
                  <line x1="600" y1="400" x2="300" y2="200" stroke="rgba(140,110,40,0.22)" strokeWidth="0.6" />
                </svg>
              </div>

              {/* Bottom triangle flap (always visible) */}
              <div className="absolute inset-0" style={{
                clipPath: "polygon(0 100%, 100% 100%, 50% 50%)",
                background: "linear-gradient(170deg, #F4E5C4, #E5D1A4 70%, #D8C28A)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4)",
              }} />

              {/* Left side flap */}
              <div className="absolute inset-0" style={{
                clipPath: "polygon(0 0, 50% 50%, 0 100%)",
                background: "linear-gradient(95deg, #ECDCB8 0%, #E1CFA4 100%)",
                boxShadow: "inset 1px 0 0 rgba(255,255,255,0.45)",
              }} />

              {/* Right side flap */}
              <div className="absolute inset-0" style={{
                clipPath: "polygon(100% 0, 50% 50%, 100% 100%)",
                background: "linear-gradient(265deg, #ECDCB8 0%, #E1CFA4 100%)",
                boxShadow: "inset -1px 0 0 rgba(255,255,255,0.45)",
              }} />

              {/* Top flap (animated) */}
              <motion.div
                className="absolute left-0 right-0 top-0 bottom-0"
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                animate={{ rotateX: stage === "opening" ? -178 : 0 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute inset-0" style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 50%)",
                  background: "linear-gradient(180deg, #F8EDD0 0%, #ECDCB0 70%, #DDC890 100%)",
                  boxShadow: "0 24px 40px -28px rgba(58,40,20,0.45), inset 0 1px 0 rgba(255,255,255,0.45)",
                }} />
                {/* Tiny corner star ornament */}
                <svg viewBox="0 0 100 100" className="absolute left-1/2 -translate-x-1/2 top-2 w-6 h-6 opacity-60" aria-hidden>
                  <path d="M50 20 L55 45 L80 50 L55 55 L50 80 L45 55 L20 50 L45 45 Z" fill="#B8962E" />
                </svg>
              </motion.div>

              {/* Wax seal at center */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                animate={
                  stage === "opening"
                    ? { scale: 0.85, opacity: 0 }
                    : { scale: [1, 1.04, 1] }
                }
                transition={
                  stage === "opening"
                    ? { duration: 0.6, ease: "easeOut" }
                    : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center relative"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, #ECC974 0%, #C69E3A 45%, #7A5A18 100%)",
                    boxShadow:
                      "inset 0 -4px 8px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,235,180,0.55), 0 10px 18px -6px rgba(126,99,26,0.55)",
                  }}
                >
                  <span
                    className="text-white/95 text-base sm:text-lg tracking-wider"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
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
              className="mt-12 font-serif-lux italic text-[14px] sm:text-[15px] text-[#5b5046] tracking-wide"
            >
              <span className="font-script text-[#B8962E] text-2xl align-middle mr-2">tap</span>
              to open
            </motion.p>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
