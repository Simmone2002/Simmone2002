import { motion } from "framer-motion";

export default function OurStory() {
  return (
    <section className="relative py-24 sm:py-32 px-6 bg-gradient-to-b from-transparent via-[#F7E7CE]/20 to-transparent" data-testid="story-section">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2 }}
          className="md:col-span-5"
        >
          <div className="relative overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1738217383884-84db20cde12b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwd2VkZGluZyUyMGNhbmRsZXMlMjBib2tlaHxlbnwwfHx8fDE3Nzk0MDQxMTR8MA&ixlib=rb-4.1.0&q=85"
              alt="Crystal candelabra bokeh"
              className="w-full h-[420px] sm:h-[520px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-1 ring-[#E8E2D2]/70 pointer-events-none" />
          </div>
          <p className="mt-3 font-serif-lux italic text-xs text-[#5b5046]">— a quiet evening, a candle, a yes.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="md:col-span-7"
        >
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            Our Story
          </p>
          <h2 className="mt-4 font-serif-lux text-4xl sm:text-5xl lg:text-6xl text-[#2A2522] leading-[1.05]">
            From a chance hello to <span className="font-script text-[#B8962E]">a lifetime</span>
          </h2>

          <div className="mt-8 space-y-5 font-serif-lux text-[17px] sm:text-[19px] leading-relaxed text-[#3a342f]">
            <p>
              It began the way the most beautiful stories do — softly, almost by accident.
              A shared smile across a crowded room, a conversation that ran longer than it should have,
              and a quiet realisation that something rare had just begun.
            </p>
            <p>
              Through long walks and late-night talks, through laughter that filled small kitchens and
              silences that needed no filling, <em>Simmone</em> &amp; <em>Kaamil</em> discovered a kind of love that
              feels both new and ancient — gentle, certain, theirs.
            </p>
            <p className="font-script text-[#B8962E] text-3xl sm:text-4xl pt-2">
              And now, they&rsquo;re choosing forever.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="hair-rule-h" />
            <span className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Toronto · Lahore · Forever</span>
            <span className="hair-rule-h" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
