import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Hero = SKY (top) with elegant overlay text + Royal Ambassador watercolor illustration (below).
 * Designed mobile-first. Text is small, refined, blended.
 */
export default function ReceptionHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const venueY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const venueScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden"
      data-testid="hero-section"
      style={{
        background:
          "linear-gradient(180deg, #f7d6b3 0%, #f3c79a 14%, #f5cfb1 28%, #f9e1c5 42%, #fcecd3 55%, #fdf3e0 66%, #FBF6EA 76%, #FBF6EA 100%)",
      }}
    >
      {/* Soft drifting clouds */}
      <div className="absolute inset-x-0 top-0 h-[58%] overflow-hidden pointer-events-none">
        {[
          { l: "-10%", t: "12%", w: 380, o: 0.5, d: 70 },
          { l: "55%",  t: "8%",  w: 320, o: 0.45, d: 90 },
          { l: "30%",  t: "26%", w: 480, o: 0.35, d: 110 },
          { l: "70%",  t: "34%", w: 280, o: 0.4, d: 80 },
        ].map((c, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: c.l, top: c.t, width: c.w, height: c.w * 0.32,
              background: `radial-gradient(ellipse at center, rgba(255,255,255,${c.o}), rgba(255,255,255,0) 65%)`,
              filter: "blur(14px)",
            }}
            animate={{ x: [0, 30, 0] }}
            transition={{ duration: c.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        {/* Faint sun glow */}
        <div className="absolute" style={{
          right: "12%", top: "14%", width: 180, height: 180,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,235,180,0.65), rgba(255,235,180,0) 60%)",
          filter: "blur(8px)",
        }} />
      </div>

      {/* Sky text overlay — small, elegant, modern */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 pt-16 sm:pt-24 px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.4 }}
          className="tracking-luxe text-[9px] sm:text-[10px] text-[#5b5046] uppercase"
        >
          <span className="hair-rule-h mr-3" /> Together with their families <span className="hair-rule-h ml-3" />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.7 }}
          className="mt-6 font-script text-[#7E631A] text-2xl sm:text-3xl"
          aria-hidden
        >
          سِمونی &amp; کامِل
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.9 }}
          className="mt-4 font-serif-lux text-[#2A2522] text-2xl sm:text-4xl lg:text-5xl"
          style={{ letterSpacing: "0.32em", fontWeight: 400 }}
        >
          SIMMONE &amp; KAAMIL
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="mt-4 flex items-center justify-center gap-3 text-[#5b5046]"
        >
          <span className="hair-rule-h" />
          <span className="font-serif-lux italic text-[12px] sm:text-[13px]">are getting married</span>
          <span className="hair-rule-h" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.4 }}
          className="mt-5 font-serif-lux text-[#3a342f] text-[13px] sm:text-sm tracking-[0.42em]"
        >
          03 &middot; 09 &middot; 2026
        </motion.p>
        <p className="mt-1 font-serif-lux italic text-[11px] sm:text-[12px] text-[#5b5046]">
          Royal Ambassador &middot; Caledon, Ontario
        </p>
      </motion.div>

      {/* Watercolor venue floating at bottom */}
      <motion.div
        style={{ y: venueY, scale: venueScale }}
        className="absolute inset-x-0 bottom-0"
      >
        <motion.img
          src="/illustrations/venue.png"
          alt="Watercolor illustration of Royal Ambassador Event Centre"
          className="block w-full max-w-[1200px] mx-auto -mb-2"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          loading="eager"
        />
        {/* Bottom seam blend into next section */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-[#FBF6EA]" />
      </motion.div>
    </section>
  );
}
