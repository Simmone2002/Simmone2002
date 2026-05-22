import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

const VENUE_ADDR = "Royal Ambassador Event Centre, 15430 Innis Lake Rd, Caledon, ON";
const GMAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE_ADDR)}`;
const ICS = "data:text/calendar;charset=utf-8," + encodeURIComponent(
  ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SK Wedding//EN","BEGIN:VEVENT",
   "UID:sk-reception-2026@simmoneandkaamil",
   "DTSTAMP:20260101T000000Z",
   "DTSTART:20260903T210000Z","DTEND:20260904T030000Z",
   "SUMMARY:Simmone & Kaamil — Wedding Reception",
   "LOCATION:Royal Ambassador Event Centre, Caledon, Ontario",
   "DESCRIPTION:You're invited to celebrate the wedding of Simmone & Kaamil.",
   "END:VEVENT","END:VCALENDAR"].join("\r\n")
);

/** Ornate gold Mughal arch frame — line art SVG, refined, never busy */
function MughalArch() {
  return (
    <svg viewBox="0 0 400 560" className="absolute inset-0 w-full h-full pointer-events-none" fill="none" stroke="#B8962E" strokeWidth="0.7" aria-hidden>
      {/* Outer arch */}
      <path d="M30 540 V 200 Q 30 30 200 30 Q 370 30 370 200 V 540" />
      {/* Inner arch */}
      <path d="M50 540 V 210 Q 50 50 200 50 Q 350 50 350 210 V 540" opacity="0.7" />
      {/* Crown ornament */}
      <g transform="translate(200,18)">
        <circle r="3.5" fill="#B8962E" />
        <path d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#B8962E" opacity="0.85" />
      </g>
      {/* Side pillars hint */}
      <path d="M30 220 L30 540 M40 240 L40 540 M370 220 L370 540 M360 240 L360 540" opacity="0.4" />
      {/* Hanging vines */}
      <g stroke="#9CAF88" strokeWidth="0.6" opacity="0.75">
        <path d="M60 60 Q 80 110 60 160 Q 90 200 60 240 Q 90 280 60 320" />
        <path d="M340 60 Q 320 110 340 160 Q 310 200 340 240 Q 310 280 340 320" />
      </g>
      {/* Tiny leaves */}
      <g fill="#9CAF88" opacity="0.85">
        {[{cx:60,cy:90},{cx:60,cy:170},{cx:60,cy:260},{cx:340,cy:90},{cx:340,cy:170},{cx:340,cy:260}].map((p,i)=>(
          <ellipse key={i} cx={p.cx} cy={p.cy} rx="3" ry="1.6" />
        ))}
      </g>
      {/* Floral rosettes at top corners */}
      {[{x:88,y:80},{x:312,y:80}].map((p,i)=>(
        <g key={i} transform={`translate(${p.x},${p.y})`}>
          <circle r="4" fill="#D4AF37" opacity="0.85" />
          {[0,60,120,180,240,300].map(a => (
            <ellipse key={a} cx="0" cy="-6" rx="2.2" ry="3.5" fill="#D4AF37" opacity="0.6" transform={`rotate(${a})`} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function ReceptionDay() {
  return (
    <section className="relative py-20 sm:py-28 px-6 overflow-hidden" data-testid="reception-day-section" style={{
      background: "linear-gradient(180deg, #FBF6EA 0%, #FFFDF7 40%, #FBF6EA 100%)",
    }}>
      <div className="max-w-3xl mx-auto text-center relative">
        <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-3" /> The Wedding Reception <span className="hair-rule-h ml-3" />
        </p>

        {/* Arabic verse + translation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2 }}
          className="mt-8"
        >
          <p className="font-script text-[#7E631A] text-2xl sm:text-3xl" aria-hidden>
            وَخَلَقْنَاكُمْ أَزْوَاجًا
          </p>
          <p className="mt-2 font-serif-lux italic text-[12px] sm:text-[13px] tracking-wide text-[#5b5046]">
            &ldquo;And We Created You In Pairs&rdquo;
          </p>
        </motion.div>

        {/* Arch + couple */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-[420px]"
          style={{ aspectRatio: "400 / 560" }}
        >
          <MughalArch />
          <div className="absolute inset-x-[8%] bottom-0 top-[12%] overflow-hidden rounded-t-[180px]">
            <img
              src="/illustrations/couple.png"
              alt="Bride in maroon and gold bridal lehnga walking hand in hand with groom in black tuxedo"
              className="block w-full h-full object-cover object-bottom"
              loading="lazy"
              data-testid="couple-image"
            />
            {/* Soft bottom blend */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#FBF6EA]/90" />
          </div>
        </motion.div>

        {/* Names + date */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="mt-10"
        >
          <h2 className="font-serif-lux text-3xl sm:text-5xl text-[#2A2522] leading-[1.1]" style={{ letterSpacing: "0.06em" }}>
            SIMMONE <span className="font-script text-[#B8962E] inline-block align-middle mx-2 text-3xl sm:text-5xl">&amp;</span> KAAMIL
          </h2>
          <p className="mt-5 font-serif-lux text-[15px] sm:text-base text-[#3a342f] tracking-[0.4em]">
            03 &middot; 09 &middot; 2026
          </p>
          <p className="mt-2 font-serif-lux italic text-sm text-[#5b5046]">
            Royal Ambassador Event Centre &middot; Caledon, Ontario
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={GMAPS} target="_blank" rel="noopener noreferrer" className="btn-ghost" data-testid="venue-maps">
              <MapPin size={14} /> Google Maps
            </a>
            <a href={ICS} download="simmone-kaamil-reception.ics" className="btn-ghost" data-testid="venue-calendar">
              <Calendar size={14} /> Add to Calendar
            </a>
            <a href="#rsvp" className="btn-gold" data-testid="venue-rsvp">RSVP</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
