import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useInvitedEvents } from "@/hooks/useInvitedEvents";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const LABELS = { mehndi: "Mehendi", nikkah: "Nikkah", reception: "Reception" };

export default function RSVPSection() {
  const invited = useInvitedEvents();
  const [form, setForm] = useState({
    name: "",
    email: "",
    guests: 1,
    events: [],
    dietary: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const toggle = (ev) => {
    setForm(f => ({
      ...f,
      events: f.events.includes(ev) ? f.events.filter(x => x !== ev) : [...f.events, ev],
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error("Please share your name."); return; }
    setLoading(true);
    try {
      const payload = {
        ...form,
        guests: Number(form.guests) || 1,
        events: form.events.map(k => LABELS[k] || k),
      };
      await axios.post(`${API}/rsvp`, payload);
      setDone(true);
      toast.success("Your reply has been received — thank you.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="relative py-24 sm:py-32 px-6" data-testid="rsvp-section">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-14">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> Kindly Respond <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-3xl sm:text-5xl text-[#2A2522]">
            Will you <span className="font-script text-[#B8962E]">join us?</span>
          </h2>
          <p className="mt-4 font-serif-lux italic text-[#5b5046]">
            Please reply by the 1st of August, 2026.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
              onSubmit={submit}
              className="relative bg-white/80 backdrop-blur-md border border-[#E8E2D2] rounded-[20px] p-7 sm:p-12 space-y-10 shadow-[0_30px_70px_-30px_rgba(58,40,20,0.2)]"
              data-testid="rsvp-form"
            >
              {/* Tiny corner ornaments */}
              {["top-3 left-3", "top-3 right-3 scale-x-[-1]", "bottom-3 left-3 scale-y-[-1]", "bottom-3 right-3 scale-x-[-1] scale-y-[-1]"].map((c, i) => (
                <svg key={i} viewBox="0 0 40 40" className={`absolute ${c} w-5 h-5`} fill="none" stroke="#D4AF37" strokeWidth="0.6" aria-hidden>
                  <path d="M2 2 L18 2 M2 2 L2 18" />
                  <circle cx="6" cy="6" r="0.8" fill="#D4AF37" />
                </svg>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Full Name</label>
                  <input className="input-luxe mt-2" placeholder="Your full name"
                         value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
                         data-testid="rsvp-name" />
                </div>
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Email</label>
                  <input type="email" className="input-luxe mt-2" placeholder="you@example.com"
                         value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                         data-testid="rsvp-email" />
                </div>
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Number of Guests</label>
                  <input type="number" min="1" max="10" className="input-luxe mt-2"
                         value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
                         data-testid="rsvp-guests" />
                </div>
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Dietary Requirements</label>
                  <input className="input-luxe mt-2" placeholder="Halal, vegetarian, allergies…"
                         value={form.dietary} onChange={e => setForm({ ...form, dietary: e.target.value })}
                         data-testid="rsvp-dietary" />
                </div>
              </div>

              <div>
                <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">You are invited to</label>
                <div className="mt-3 flex flex-wrap gap-3">
                  {invited.map((k) => {
                    const active = form.events.includes(k);
                    return (
                      <button type="button" key={k} onClick={() => toggle(k)}
                        className={`px-5 py-2.5 rounded-full text-[11px] tracking-luxe-sm uppercase border transition-all duration-500 ${active
                          ? "bg-[#D4AF37] text-white border-[#D4AF37] shadow-[0_10px_30px_-10px_rgba(212,175,55,0.55)]"
                          : "bg-transparent text-[#2A2522] border-[#E8E2D2] hover:border-[#D4AF37] hover:text-[#B8962E]"}`}
                        data-testid={`rsvp-event-${k}`} aria-pressed={active}>
                        {active ? "Joining" : "Attending"} · {LABELS[k]}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 font-serif-lux italic text-[12px] text-[#5b5046]">
                  Select all the events you'll be joining us for.
                </p>
              </div>

              <div>
                <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">A Note for the Couple</label>
                <textarea rows="4" className="input-luxe mt-2 resize-none"
                          placeholder="A blessing, a memory, a wish…"
                          value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                          data-testid="rsvp-message" />
              </div>

              <div className="pt-2 flex justify-center">
                <button type="submit" disabled={loading} className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed" data-testid="rsvp-submit">
                  {loading ? "Sending…" : "Send Reply"}
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/80 backdrop-blur-md border border-[#E8E2D2] rounded-[20px] p-12 sm:p-16 text-center shadow-[0_30px_70px_-30px_rgba(58,40,20,0.2)]"
              data-testid="rsvp-confirmation"
            >
              <p className="font-script text-[#B8962E] text-5xl sm:text-6xl">Thank you.</p>
              <div className="hair-rule mx-auto my-6" />
              <p className="font-serif-lux italic text-[17px] sm:text-[19px] text-[#5b5046] max-w-md mx-auto">
                Your reply has been received with so much love. We can&rsquo;t wait to celebrate with you.
              </p>
              <p className="mt-6 tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">
                With love — Simmone &amp; Kaamil
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
