import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function CoupleIllustration() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-1.2, 1.2]);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 px-6" data-testid="couple-illustration">
      <div className="max-w-5xl mx-auto text-center">
        <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase mb-6">
          <span className="hair-rule-h mr-3" />
          Two Souls, One Story
          <span className="hair-rule-h ml-3" />
        </p>

        <motion.div
          style={{ y, rotate }}
          animate={{ y: [0, -6, 0] }}
          transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
          className="mx-auto mt-6"
        >
          <motion.img
            src="https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/c471a4d9256b53c1b0930a49e4488b7b7b295f4151c220ba3c18135a44f6f9d4.png"
            alt="A Ghibli-inspired illustration of Simmone and Kaamil from behind, holding hands"
            className="mx-auto max-w-[480px] w-full drop-shadow-[0_30px_50px_rgba(58,40,20,0.18)]"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            data-testid="couple-illustration-image"
          />
        </motion.div>

        <p className="mt-10 font-serif-lux italic text-[17px] sm:text-[19px] text-[#5b5046] max-w-xl mx-auto leading-relaxed">
          &ldquo;Two hearts, woven by warm laughter and quiet promises, walking gently into forever.&rdquo;
        </p>
      </div>
    </section>
  );
}
