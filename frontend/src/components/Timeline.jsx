import { motion } from "framer-motion";
import { Sparkles, BookOpen, UtensilsCrossed, Music4, Flower2 } from "lucide-react";

const items = [
  { key: "welcome", time: "6:00 PM", title: "Welcome", urdu: "آمد", text: "Champagne, gentle music, and warm hellos as the evening begins.", Icon: Sparkles },
  { key: "ceremony", time: "6:45 PM", title: "Ceremony", urdu: "تقریب", text: "A quiet moment of vows and blessings, witnessed by all we love.", Icon: BookOpen },
  { key: "dinner",   time: "7:30 PM", title: "Dinner",   urdu: "ضیافت", text: "A long table beneath warm light — courses inspired by both our homes.", Icon: UtensilsCrossed },
  { key: "dancing",  time: "9:15 PM", title: "Dancing",  urdu: "رقص",   text: "When the music rises — please dance with us, late into the night.", Icon: Music4 },
  { key: "farewell", time: "11:30 PM", title: "Farewell", urdu: "الوداع", text: "Sparklers, soft goodbyes, and the first walk into forever.", Icon: Flower2 },
];

export default function Timeline() {
  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="timeline-section">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> The Evening <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-3xl sm:text-5xl text-[#2A2522]">
            How the night <span className="font-script text-[#B8962E]">will unfold</span>
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Vertical hairline */}
          <div className="absolute left-3 sm:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />

          {items.map((it, i) => (
            <motion.div
              key={it.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-12 last:mb-0"
              data-testid={`timeline-${it.key}`}
            >
              {/* Bullet */}
              <span className="absolute -left-6 sm:-left-8 top-1.5 w-3 h-3 rounded-full" style={{
                background: "radial-gradient(circle at 30% 30%, #ECC974, #B8962E)",
                boxShadow: "0 0 0 4px rgba(212,175,55,0.12)",
              }} />

              <div className="flex items-start gap-4">
                <it.Icon size={18} className="mt-1 text-[#B8962E] shrink-0" />
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif-lux text-2xl sm:text-3xl text-[#2A2522]">{it.title}</h3>
                    <span className="font-script text-[#B8962E] text-2xl shrink-0" aria-hidden>{it.urdu}</span>
                  </div>
                  <p className="mt-1 tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">{it.time}</p>
                  <p className="mt-3 font-serif-lux italic text-[16px] sm:text-[17px] leading-relaxed text-[#3a342f] max-w-xl">
                    {it.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
