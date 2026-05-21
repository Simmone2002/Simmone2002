import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const EVENTS = ["Mehndi", "Nikkah", "Reception"];

export default function RSVPSection() {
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

  const toggleEvent = (ev) => {
    setForm((f) => ({
      ...f,
      events: f.events.includes(ev) ? f.events.filter((x) => x !== ev) : [...f.events, ev],
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Please tell us your name.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/rsvp`, {
        ...form,
        guests: Number(form.guests) || 1,
      });
      setDone(true);
      toast.success("Thank you — your RSVP has been received.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-24 sm:py-32 px-6" data-testid="rsvp-section">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
            <span className="hair-rule-h mr-3" /> Kindly Respond <span className="hair-rule-h ml-3" />
          </p>
          <h2 className="mt-6 font-serif-lux text-4xl sm:text-5xl text-[#2A2522]">
            Will you <span className="font-script text-[#B8962E]">join us?</span>
          </h2>
          <p className="mt-4 font-serif-lux italic text-[#5b5046]">
            Please share your reply by the 15th of August.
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
              className="glass rounded-2xl p-8 sm:p-12 space-y-8"
              data-testid="rsvp-form"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Full Name</label>
                  <input
                    className="input-luxe mt-2"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    data-testid="rsvp-name"
                  />
                </div>
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Email (optional)</label>
                  <input
                    type="email"
                    className="input-luxe mt-2"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    data-testid="rsvp-email"
                  />
                </div>
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Number of Guests</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    className="input-luxe mt-2"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    data-testid="rsvp-guests"
                  />
                </div>
                <div>
                  <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Dietary Requirements</label>
                  <input
                    className="input-luxe mt-2"
                    placeholder="Halal, vegetarian, allergies…"
                    value={form.dietary}
                    onChange={(e) => setForm({ ...form, dietary: e.target.value })}
                    data-testid="rsvp-dietary"
                  />
                </div>
              </div>

              <div>
                <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">Attending</label>
                <div className="mt-3 flex flex-wrap gap-3">
                  {EVENTS.map((ev) => {
                    const active = form.events.includes(ev);
                    return (
                      <button
                        type="button"
                        key={ev}
                        onClick={() => toggleEvent(ev)}
                        className={`px-5 py-2.5 rounded-full text-[11px] tracking-luxe-sm uppercase border transition-all duration-400 ${
                          active
                            ? "bg-[#D4AF37] text-white border-[#D4AF37] shadow-[0_10px_30px_-10px_rgba(212,175,55,0.5)]"
                            : "bg-transparent text-[#2A2522] border-[#E8E2D2] hover:border-[#D4AF37] hover:text-[#B8962E]"
                        }`}
                        data-testid={`rsvp-event-${ev.toLowerCase()}`}
                        aria-pressed={active}
                      >
                        {ev}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">A Note for the Couple</label>
                <textarea
                  rows="4"
                  className="input-luxe mt-2 resize-none"
                  placeholder="A blessing, a memory, a wish…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  data-testid="rsvp-message"
                />
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed"
                  data-testid="rsvp-submit"
                >
                  {loading ? "Sending…" : "Send Reply"}
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="glass rounded-2xl p-12 sm:p-16 text-center"
              data-testid="rsvp-confirmation"
            >
              <p className="font-script text-[#B8962E] text-5xl sm:text-6xl">Thank you.</p>
              <div className="hair-rule mx-auto my-6" />
              <p className="font-serif-lux italic text-[17px] sm:text-[19px] text-[#5b5046] max-w-md mx-auto">
                Your reply has been received with so much love.
                We can&rsquo;t wait to celebrate with you.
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
