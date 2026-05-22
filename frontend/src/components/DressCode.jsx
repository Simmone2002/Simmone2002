import { motion } from "framer-motion";

const palettes = [
  { name: "Champagne",  shades: ["#F7E7CE", "#EAD7AC", "#C7A56B"], label: "Soft & luminous" },
  { name: "Blush",      shades: ["#FDECEF", "#F3CFD5", "#D29CA4"], label: "Romantic" },
  { name: "Sage",       shades: ["#E6EBDC", "#B9C7A4", "#7E9572"], label: "Quiet & natural" },
  { name: "Rose Gold",  shades: ["#F4D9D5", "#E0AFAB", "#B76E79"], label: "Modern romance" },
  { name: "Ivory",      shades: ["#FBF6EA", "#EFE4CC", "#D6C49A"], label: "Timeless" },
  { name: "Dusk Mauve", shades: ["#E8DEE5", "#C5B0C2", "#8E7088"], label: "Editorial" },
];

export default function DressCode() {
  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="dresscode-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> Reception Dress Code <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-3xl sm:text-5xl text-[#2A2522]">
            A palette of <span className="font-script text-[#B8962E]">pastels</span>
          </h2>
          <p className="mt-4 font-serif-lux italic text-[#5b5046] max-w-xl mx-auto">
            Dress softly. Choose any of these tones — let the room feel like a single, beautiful exhale.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8">
          {palettes.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group"
              data-testid={`palette-${p.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              {/* Stacked swatches */}
              <div className="relative h-44 sm:h-52 rounded-md overflow-hidden border border-[#E8E2D2] shadow-[0_20px_50px_-30px_rgba(58,40,20,0.35)]">
                {p.shades.map((c, j) => (
                  <div key={j} className="absolute inset-0" style={{
                    background: c,
                    clipPath: j === 0 ? "polygon(0 0, 100% 0, 100% 38%, 0 55%)"
                      : j === 1 ? "polygon(0 55%, 100% 38%, 100% 70%, 0 80%)"
                      : "polygon(0 80%, 100% 70%, 100% 100%, 0 100%)",
                  }} />
                ))}
                {/* hairline shine */}
                <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0) 35%)",
                }} />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-serif-lux text-[18px] sm:text-[20px] text-[#2A2522]">{p.name}</h3>
                <span className="font-serif-lux italic text-[12px] text-[#5b5046]">{p.label}</span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {p.shades.map((c, j) => (
                  <span key={j} className="w-3 h-3 rounded-full" style={{ background: c, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)" }} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-14 text-center font-serif-lux italic text-sm text-[#5b5046]">
          Kindly avoid red and bridal whites · Western formal or Eastern wear, both welcome
        </p>
      </div>
    </section>
  );
}
