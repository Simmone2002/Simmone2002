import { motion } from "framer-motion";

const codes = [
  { event: "Mehndi", code: "Festive Eastern wear", palette: "Deep greens, gold accents", accent: "#0A3B2A" },
  { event: "Nikkah", code: "Modest formal", palette: "Ivories, soft rose gold", accent: "#B76E79" },
  { event: "Reception", code: "Pastels", palette: "Blush · Sage · Champagne", accent: "#9CAF88" },
];

export default function DressCode() {
  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="dresscode-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> A note on attire <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-4xl sm:text-5xl text-[#2A2522]">
            Dress <span className="font-script text-[#B8962E]">elegantly</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {codes.map((c, i) => (
            <motion.div
              key={c.event}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
              className="relative rounded-2xl border border-[#E8E2D2] bg-white/60 p-8 sm:p-10 text-center"
              data-testid={`dresscode-${c.event.toLowerCase()}`}
            >
              <div className="mx-auto w-9 h-9 rounded-full" style={{ background: c.accent, opacity: 0.85 }} />
              <h3 className="mt-6 font-serif-lux text-2xl sm:text-3xl text-[#2A2522]">{c.event}</h3>
              <div className="hair-rule-h my-3 inline-block" />
              <p className="font-serif-lux italic text-[#5b5046]">{c.code}</p>
              <p className="mt-3 text-[11px] tracking-luxe-sm uppercase text-[#5b5046]">{c.palette}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
