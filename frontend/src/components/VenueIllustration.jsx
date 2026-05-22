import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

const VENUE_ADDRESS = "Royal Ambassador Event Centre, 15430 Innis Lake Rd, Caledon, ON";
const GMAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE_ADDRESS)}`;
// .ics calendar download (Sept 3 2026 17:00 EDT)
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

export default function VenueIllustration() {
  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="venue-section">
      <div className="max-w-3xl mx-auto text-center">
        <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-3" /> The Venue <span className="hair-rule-h ml-3" />
        </p>
        <h2 className="mt-6 font-serif-lux text-3xl sm:text-5xl text-[#2A2522] leading-[1.05]">
          Royal Ambassador <span className="font-script text-[#B8962E]">Event Centre</span>
        </h2>
        <p className="mt-3 font-serif-lux italic text-[#5b5046]">Caledon · Ontario</p>

        {/* Ornate frame around watercolor illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-[640px]"
        >
          {/* Outer frame with subtle Mughal corner motifs */}
          <div className="relative p-3 sm:p-4 rounded-sm" style={{
            background: "linear-gradient(180deg, #F7E7CE, #EEDDB5)",
            boxShadow: "0 30px 80px -30px rgba(58,40,20,0.25)",
          }}>
            {/* corner ornaments */}
            {[
              { c: "top-1 left-1", r: "" },
              { c: "top-1 right-1", r: "scale-x-[-1]" },
              { c: "bottom-1 left-1", r: "scale-y-[-1]" },
              { c: "bottom-1 right-1", r: "scale-x-[-1] scale-y-[-1]" },
            ].map((o, i) => (
              <svg key={i} viewBox="0 0 40 40" className={`absolute ${o.c} w-6 h-6 ${o.r}`} fill="none" stroke="#B8962E" strokeWidth="0.7" aria-hidden>
                <path d="M2 2 L18 2 M2 2 L2 18" />
                <path d="M4 12 q 6 -6 12 -6 q -6 6 -12 6 z" opacity="0.7" />
                <circle cx="8" cy="8" r="0.9" fill="#B8962E" />
              </svg>
            ))}
            <div className="relative overflow-hidden rounded-sm bg-[#FBF7EE]">
              <img
                src="/illustrations/venue.png"
                alt="Watercolor illustration of Royal Ambassador Event Centre"
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          </div>

          <p className="mt-6 font-serif-lux italic text-[15px] text-[#5b5046] max-w-md mx-auto">
            A grand garden estate of arched windows and golden stone — where our forever begins.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={GMAPS} target="_blank" rel="noopener noreferrer" className="btn-ghost" data-testid="venue-maps">
              <MapPin size={14} /> Google Maps
            </a>
            <a href={ICS} download="simmone-kaamil-reception.ics" className="btn-ghost" data-testid="venue-calendar">
              <Calendar size={14} /> Add to Calendar
            </a>
            <a href="#rsvp" className="btn-gold" data-testid="venue-rsvp">
              RSVP
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
