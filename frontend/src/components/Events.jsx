import { motion } from "framer-motion";

const events = [
  {
    key: "mehndi",
    name: "Mehndi",
    date: "Saturday, 31st August",
    venue: "Candles Banquet Hall",
    palette: "Deep Green & Gold",
    motif: "henna",
    bg: "https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/90906a5d8eccbf69d2ecdafe0285f545c2d0ee04a1aad15158a8cdb276ad7a58.png",
    accent: "#0A3B2A",
  },
  {
    key: "nikkah",
    name: "Nikkah",
    date: "Sunday, 1st September",
    venue: "ISNA Mosque",
    palette: "Ivory & Rose Gold",
    motif: "crescent",
    bg: "https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/7a81dba5a9259a489695f9fadb4d562a37d7a5cf39f40331ed7378aee7c09211.png",
    accent: "#B76E79",
  },
  {
    key: "reception",
    name: "Reception",
    date: "Wednesday, 3rd September",
    venue: "Royal Ambassador Event Centre, Caledon",
    palette: "Blush, Sage & Champagne",
    motif: "rose",
    bg: "https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/c2c2400c6108c0069ec3bc5c27e3805c24306b183a3e9943dbcb230ca14b1181.png",
    accent: "#9CAF88",
  },
];

function Motif({ kind, color }) {
  if (kind === "henna") {
    return (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke={color} strokeWidth="0.8" aria-hidden>
        <circle cx="22" cy="22" r="3" />
        <circle cx="22" cy="22" r="9" />
        <path d="M22 4c2 4 6 4 6 8s-4 4-6 4-6 0-6-4 4-4 6-8z" />
        <path d="M22 40c-2-4-6-4-6-8s4-4 6-4 6 0 6 4-4 4-6 8z" />
        <path d="M4 22c4-2 4-6 8-6s4 4 4 6 0 6-4 6-4-4-8-6z" />
        <path d="M40 22c-4 2-4 6-8 6s-4-4-4-6 0-6 4-6 4 4 8 6z" />
      </svg>
    );
  }
  if (kind === "crescent") {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="0.9" aria-hidden>
        <path d="M28 8 a14 14 0 1 0 0 24 a10 10 0 1 1 0-24 z" />
        <circle cx="32" cy="14" r="0.9" fill={color} />
      </svg>
    );
  }
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke={color} strokeWidth="0.8" aria-hidden>
      <circle cx="22" cy="22" r="4" />
      <path d="M22 6c4 3 4 9 0 12-4-3-4-9 0-12z" />
      <path d="M22 38c-4-3-4-9 0-12 4 3 4 9 0 12z" />
      <path d="M6 22c3-4 9-4 12 0-3 4-9 4-12 0z" />
      <path d="M38 22c-3-4-9-4-12 0 3 4 9 4 12 0z" />
    </svg>
  );
}

export default function Events() {
  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="events-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> The Celebrations <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-4xl sm:text-5xl lg:text-6xl text-[#2A2522]">
            Three evenings, <span className="font-script text-[#B8962E]">one forever</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {events.map((ev, i) => (
            <motion.article
              key={ev.key}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.0, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl glass p-8 sm:p-10"
              data-testid={`event-card-${ev.key}`}
            >
              {/* Texture wash */}
              <div
                className="absolute inset-0 opacity-40 group-hover:opacity-55 transition-opacity duration-700"
                style={{
                  backgroundImage: `url('${ev.bg}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  mixBlendMode: "multiply",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/45 to-white/65" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="tracking-luxe text-[10px] uppercase text-[#5b5046]">0{i + 1}</span>
                  <Motif kind={ev.motif} color={ev.accent} />
                </div>

                <h3 className="mt-8 font-serif-lux text-4xl sm:text-5xl text-[#2A2522]">{ev.name}</h3>
                <div className="mt-3 hair-rule-h" />

                <p className="mt-5 font-serif-lux italic text-[15px] text-[#5b5046]">{ev.date}</p>
                <p className="mt-1 font-sans-lux text-[13px] tracking-wide text-[#2A2522]">{ev.venue}</p>

                <div className="mt-10 flex items-center justify-between">
                  <span className="text-[10px] tracking-luxe uppercase text-[#5b5046]">Palette</span>
                  <span className="font-serif-lux italic text-[13px]" style={{ color: ev.accent }}>{ev.palette}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
