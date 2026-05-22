import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

/**
 * Minimal full-screen envelope inspired by the reference photo:
 * cream paper fills the viewport, 4 diagonal folds meeting at center,
 * a single gold wax seal with an embossed heart at the geometric center.
 * Tap anywhere to open. The whole thing fades / lifts away on tap.
 */
export default function Envelope({ onOpen }) {
  const [stage, setStage] = useState("idle"); // idle -> opening -> done

  const trigger = () => {
    if (stage !== "idle") return;
    setStage("opening");
    setTimeout(() => {
      setStage("done");
      onOpen?.();
    }, 1700);
  };

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.section
          key="envelope-scene"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 overflow-hidden cursor-elegant"
          onClick={trigger}
          role="button"
          aria-label="Open invitation"
          data-testid="envelope-scene"
        >
          {/* PAPER — full viewport cream */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 35%, #FDFAF1 0%, #F6EEDB 60%, #EFE3C4 100%)",
            }}
            animate={stage === "opening" ? { scale: 1.06, opacity: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* paper grain */}
            <div
              className="absolute inset-0 opacity-[0.22] mix-blend-multiply"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.7'/></svg>\")",
              }}
            />
            {/* subtle warm vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(58,40,20,0.08) 100%)",
              }}
            />
            {/* 4 diagonal folds — corners to center */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <defs>
                <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(140,110,40,0)" />
                  <stop offset="50%" stopColor="rgba(140,110,40,0.42)" />
                  <stop offset="100%" stopColor="rgba(140,110,40,0)" />
                </linearGradient>
              </defs>
              <line x1="0" y1="0" x2="50" y2="50" stroke="url(#foldGrad)" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
              <line x1="100" y1="0" x2="50" y2="50" stroke="url(#foldGrad)" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
              <line x1="0" y1="100" x2="50" y2="50" stroke="url(#foldGrad)" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
              <line x1="100" y1="100" x2="50" y2="50" stroke="url(#foldGrad)" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
            </svg>
            {/* slight shadow at the V meeting point */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42vmin] h-[42vmin] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(58,40,20,0.08) 0%, rgba(58,40,20,0) 60%)",
              }}
            />
          </motion.div>

          {/* WAX SEAL — perfectly centered, embossed heart */}
          <motion.div
            className="absolute left-1/2 top-1/2 pointer-events-none"
            style={{ x: "-50%", y: "-50%" }}
            animate={
              stage === "opening"
                ? { scale: [1, 1.18, 0.9], opacity: [1, 1, 0] }
                : { scale: [1, 1.035, 1] }
            }
            transition={
              stage === "opening"
                ? { duration: 1.2, ease: [0.22, 1, 0.36, 1], times: [0, 0.5, 1] }
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <WaxSeal />
          </motion.div>

          {/* tiny tap hint — pulsing, very subtle, bottom */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={stage === "opening" ? { opacity: 0 } : { opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 tracking-luxe-sm text-[10px] uppercase text-[#7A5A18]/80"
          >
            tap to open
          </motion.p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/** Gold wax seal with hand-drawn embossed heart — natural imperfect edge */
function WaxSeal() {
  return (
    <div className="relative" style={{ width: "30vmin", height: "30vmin", maxWidth: 220, maxHeight: 220, minWidth: 130, minHeight: 130 }}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-[0_14px_22px_rgba(126,99,26,0.45)]">
        <defs>
          {/* radial gold for the body */}
          <radialGradient id="wax" cx="38%" cy="32%" r="78%">
            <stop offset="0%" stopColor="#F2D58C" />
            <stop offset="38%" stopColor="#D2A847" />
            <stop offset="78%" stopColor="#A37B22" />
            <stop offset="100%" stopColor="#7A5A18" />
          </radialGradient>
          {/* embossed darken used for heart shading */}
          <radialGradient id="emb" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(255,235,180,0.45)" />
            <stop offset="100%" stopColor="rgba(80,55,15,0.0)" />
          </radialGradient>
          {/* organic seal edge */}
          <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3" />
            <feDisplacementMap in="SourceGraphic" scale="6" />
          </filter>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* organic wax body */}
        <g filter="url(#rough)">
          <circle cx="100" cy="100" r="84" fill="url(#wax)" />
        </g>
        {/* inner highlight wash */}
        <circle cx="100" cy="100" r="80" fill="url(#emb)" />
        {/* faint inner ring (embossed) */}
        <circle cx="100" cy="100" r="74" fill="none" stroke="rgba(255,235,180,0.35)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="74" fill="none" stroke="rgba(80,55,15,0.35)" strokeWidth="0.6" transform="translate(0,1.2)" />

        {/* HEART — embossed, slightly imperfect hand-drawn feel */}
        <g transform="translate(100 102)">
          {/* dark embossed shadow underneath (gives depth) */}
          <path
            d="M0 28
               C -28 12, -42 -8, -28 -22
               C -16 -32, -4 -22, 0 -10
               C 4 -22, 16 -32, 28 -22
               C 42 -8, 28 12, 0 28 Z"
            fill="none"
            stroke="rgba(80,55,15,0.55)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0.8, 1.4)"
            filter="url(#softShadow)"
          />
          {/* light highlight on top of heart edge */}
          <path
            d="M0 28
               C -28 12, -42 -8, -28 -22
               C -16 -32, -4 -22, 0 -10
               C 4 -22, 16 -32, 28 -22
               C 42 -8, 28 12, 0 28 Z"
            fill="none"
            stroke="rgba(255,235,180,0.6)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-0.5, -0.9)"
          />
          {/* main heart stroke */}
          <path
            d="M0 28
               C -28 12, -42 -8, -28 -22
               C -16 -32, -4 -22, 0 -10
               C 4 -22, 16 -32, 28 -22
               C 42 -8, 28 12, 0 28 Z"
            fill="none"
            stroke="rgba(120,90,30,0.85)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* tiny tail / signature flourish at the bottom-right (matches reference) */}
          <path
            d="M2 28 C 6 32, 9 34, 12 33"
            fill="none"
            stroke="rgba(120,90,30,0.75)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
