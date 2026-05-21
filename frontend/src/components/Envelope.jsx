import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const trigger = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onOpen?.(), 1700);
  };

  return (
    <AnimatePresence>
      <motion.section
        key="envelope-scene"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
        className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
        data-testid="envelope-scene"
      >
        {/* Cinematic backdrop */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl"
            style={{
              backgroundImage:
                "url('https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/860761ac5dd717c235e2e481111abf196f1d5d9410e035916b97dc1bce10b377.png')",
              filter: "saturate(1.15) brightness(0.9)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF9]/60 via-[#FDFCF9]/30 to-[#FDFCF9]/85" />
          {/* Bokeh dots */}
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${(i * 73) % 100}%`,
                top: `${(i * 41) % 100}%`,
                width: 8 + (i % 5) * 6,
                height: 8 + (i % 5) * 6,
                background:
                  "radial-gradient(circle, rgba(247,231,206,0.9), rgba(212,175,55,0.0) 70%)",
                filter: "blur(6px)",
              }}
              animate={{ y: [0, -16, 0], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 6 + (i % 4), repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
            />
          ))}
        </div>

        {/* Centerpiece */}
        <div className="relative z-10 px-6 text-center select-none">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="mb-7"
          >
            <p className="tracking-luxe-sm text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
              The Wedding of
            </p>
          </motion.div>

          {/* Envelope */}
          <motion.button
            onClick={trigger}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={!opening ? { y: [0, -4, 0] } : {}}
            transition={!opening ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : {}}
            className="relative mx-auto cursor-elegant block"
            style={{ width: "min(92vw, 540px)", aspectRatio: "1.55 / 1" }}
            data-testid="envelope-button"
            aria-label="Open invitation"
          >
            {/* Envelope body */}
            <div className="absolute inset-0 envelope-shadow rounded-[6px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(155deg, #FFFDF7 0%, #F5EBD8 60%, #EFE2C6 100%)",
              }}>
              {/* Diamond fold lines */}
              <svg viewBox="0 0 600 380" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <line x1="0" y1="380" x2="300" y2="170" stroke="rgba(184,150,46,0.22)" strokeWidth="1"/>
                <line x1="600" y1="380" x2="300" y2="170" stroke="rgba(184,150,46,0.22)" strokeWidth="1"/>
              </svg>

              {/* Names sit in the lower visible portion (below the flap V) */}
              <div className="absolute left-0 right-0 bottom-0 h-[35%] flex flex-col items-center justify-center px-6">
                <span className="font-script text-[#B8962E] text-2xl sm:text-3xl leading-none">Simmone &amp; Kaamil</span>
                <div className="mt-2 flex items-center gap-3 opacity-70">
                  <span className="hair-rule-h" />
                  <span className="font-serif-lux text-[9px] tracking-luxe text-[#5b5046]">EST. 2025</span>
                  <span className="hair-rule-h" />
                </div>
              </div>
            </div>

            {/* Flap */}
            <motion.div
              className="absolute left-0 right-0 top-0"
              style={{
                height: "60%",
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
              }}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: opening ? -178 : 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="absolute inset-0"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background:
                    "linear-gradient(165deg, #F8EFD8 0%, #E9D7AE 70%, #D8C28A 100%)",
                  boxShadow: "0 18px 30px -18px rgba(58,40,20,0.45)",
                }}
              />
              {/* Wax seal on the closed flap */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2"
                style={{ top: "55%" }}
                animate={!opening ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={!opening ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" } : {}}
              >
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, #E8C56A, #B8962E 55%, #7E631A 100%)",
                    boxShadow: "inset 0 -3px 6px rgba(0,0,0,0.25), 0 8px 18px -6px rgba(126,99,26,0.55)",
                  }}
                >
                  <span className="font-script text-white/95 text-2xl sm:text-3xl leading-none -mt-0.5">S&amp;K</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Invitation card rising */}
            <motion.div
              className="absolute left-[8%] right-[8%] top-[18%] bottom-[12%] rounded-sm"
              initial={{ y: 0, opacity: 0 }}
              animate={opening ? { y: -120, opacity: 1 } : { y: 0, opacity: 0 }}
              transition={{ delay: 0.6, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: "linear-gradient(180deg, #FFFFFF, #FDFCF9)",
                border: "1px solid #E8E2D2",
                boxShadow: "0 22px 50px -20px rgba(58,40,20,0.35)",
              }}
            >
              <div className="h-full w-full flex flex-col items-center justify-center px-6">
                <span className="text-[10px] tracking-luxe text-[#5b5046]">YOU ARE INVITED</span>
                <span className="font-script text-[#B8962E] text-3xl mt-3">Simmone &amp; Kaamil</span>
                <span className="font-serif-lux italic text-sm text-[#5b5046] mt-2">are getting married</span>
              </div>
            </motion.div>
          </motion.button>

          {/* CTA */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="mt-10 font-serif-lux italic text-[15px] sm:text-base text-[#5b5046]"
          >
            You&rsquo;re Invited — <span className="font-script text-[#B8962E] text-2xl align-middle">tap to open</span>
          </motion.p>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
