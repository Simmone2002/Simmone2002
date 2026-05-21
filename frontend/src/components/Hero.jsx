import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const stagger = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 1.1, delay: 0.2 + i * 0.18, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden" data-testid="hero-section">
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-10 -bottom-10 bg-cover bg-center"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/860761ac5dd717c235e2e481111abf196f1d5d9410e035916b97dc1bce10b377.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(1.05)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF9]/40 via-[#FDFCF9]/55 to-[#FDFCF9]" />
      </motion.div>

      <motion.div style={{ y: textY }} className="relative z-10 pt-28 sm:pt-36 pb-24 px-6 text-center">
        <motion.p variants={stagger} initial="hidden" animate="show" custom={0} className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-4" />
          The Wedding of
          <span className="hair-rule-h ml-4" />
        </motion.p>

        <motion.h1
          variants={stagger} initial="hidden" animate="show" custom={1}
          className="mt-10 font-serif-lux text-[#2A2522] text-5xl sm:text-7xl lg:text-[110px] leading-[1.02]"
          style={{ letterSpacing: "0.18em" }}
        >
          S I M M O N E
        </motion.h1>

        <motion.div variants={stagger} initial="hidden" animate="show" custom={2} className="my-3 sm:my-5 flex items-center justify-center gap-4">
          <span className="hair-rule-h" />
          <span className="font-script text-[#B8962E] text-5xl sm:text-6xl leading-none">&amp;</span>
          <span className="hair-rule-h" />
        </motion.div>

        <motion.h1
          variants={stagger} initial="hidden" animate="show" custom={3}
          className="font-serif-lux text-[#2A2522] text-5xl sm:text-7xl lg:text-[110px] leading-[1.02]"
          style={{ letterSpacing: "0.18em" }}
        >
          K A A M I L
        </motion.h1>

        <motion.p
          variants={stagger} initial="hidden" animate="show" custom={4}
          className="mt-10 font-script text-[#B8962E] text-4xl sm:text-5xl"
        >
          are getting married
        </motion.p>

        <motion.div variants={stagger} initial="hidden" animate="show" custom={5} className="mt-10 flex flex-col items-center gap-3">
          <p className="font-serif-lux italic text-[15px] sm:text-base text-[#5b5046]">
            03 . 09 . 2025 &nbsp;·&nbsp; Royal Ambassador Event Centre &nbsp;·&nbsp; Caledon
          </p>
          <div className="hair-rule" />
        </motion.div>
      </motion.div>
    </section>
  );
}
