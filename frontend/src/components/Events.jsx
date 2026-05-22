import { motion } from "framer-motion";
import { useInvitedEvents } from "@/hooks/useInvitedEvents";

const ALL_EVENTS = [
  {
    key: "mehndi",
    name: "Mehendi",
    urdu: "مہندی",
    date: "Saturday · 31 August",
    venue: "Candles Banquet Hall",
    bg: "https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/90906a5d8eccbf69d2ecdafe0285f545c2d0ee04a1aad15158a8cdb276ad7a58.png",
    accent: "#0A3B2A",
    palette: "Deep Green · Gold",
    word: "Henna · Music · Laughter",
  },
  {
    key: "nikkah",
    name: "Nikkah",
    urdu: "نکاح",
    date: "Sunday · 1 September",
    venue: "ISNA Mosque",
    bg: "https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/7a81dba5a9259a489695f9fadb4d562a37d7a5cf39f40331ed7378aee7c09211.png",
    accent: "#B76E79",
    palette: "Ivory · Champagne · Rose Gold",
    word: "Vows · Prayer · Beginning",
  },
  {
    key: "reception",
    name: "Reception",
    urdu: "ولیمہ",
    date: "Wednesday · 3 September",
    venue: "Royal Ambassador · Caledon",
    bg: "https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/c2c2400c6108c0069ec3bc5c27e3805c24306b183a3e9943dbcb230ca14b1181.png",
    accent: "#9CAF88",
    palette: "Sage · Blush · Gold",
    word: "Dinner · Dancing · Forever",
  },
];

function MehendiLine({ color }) {
  return (
    <svg viewBox="0 0 220 14" className="w-32 h-3 opacity-80" fill="none" stroke={color} strokeWidth="0.8" aria-hidden>
      <path d="M0 7 H 80" />
      <circle cx="92" cy="7" r="2.2" />
      <path d="M104 7 q 6 -7 12 0 q -6 7 -12 0 z" />
      <circle cx="128" cy="7" r="2.2" />
      <path d="M140 7 H 220" />
    </svg>
  );
}

export default function Events() {
  const invited = useInvitedEvents();
  const events = ALL_EVENTS.filter(e => invited.includes(e.key));

  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="events-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> Events Before Forever <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-3xl sm:text-5xl text-[#2A2522]">
            Three quiet acts of <span className="font-script text-[#B8962E]">celebration</span>
          </h2>
        </div>

        <div className={`grid gap-6 lg:gap-8 ${events.length === 1 ? "grid-cols-1 max-w-md mx-auto" : events.length === 2 ? "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto" : "grid-cols-1 md:grid-cols-3"}`}>
          {events.map((ev, i) => (
            <motion.article
              key={ev.key}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-[#E8E2D2] bg-white/70"
              data-testid={`event-card-${ev.key}`}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${ev.bg}')` }}
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.0) 30%, rgba(255,255,255,0.05) 60%, rgba(255,255,255,0.95))" }} />
                <p className="absolute top-5 left-5 text-white text-3xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] font-script" aria-hidden>{ev.urdu}</p>
                <span className="absolute top-6 right-5 tracking-luxe text-[10px] uppercase text-white/95">0{i + 1}</span>
              </div>

              <div className="px-7 sm:px-8 pb-9 -mt-6 relative">
                <h3 className="font-serif-lux text-3xl sm:text-4xl text-[#2A2522]">{ev.name}</h3>
                <div className="mt-3"><MehendiLine color={ev.accent} /></div>

                <p className="mt-5 font-serif-lux italic text-[15px] text-[#2A2522]">{ev.date}</p>
                <p className="mt-1 font-serif-lux italic text-[14px] text-[#5b5046]">{ev.venue}</p>

                <div className="mt-6 pt-5 border-t border-[#E8E2D2] flex items-center justify-between">
                  <span className="text-[10px] tracking-luxe uppercase text-[#5b5046]">{ev.word}</span>
                  <span className="font-serif-lux italic text-[12px]" style={{ color: ev.accent }}>{ev.palette}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
