import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const services = [
  "General Check-up",
  "Restorative Dentistry",
  "Implants",
  "Aesthetic Treatments",
  "Orthodontics",
  "Endodontics",
  "Other",
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <section
      id="contact"
      style={{ scrollMarginTop: "72px" }}
      className="bg-[hsl(36,25%,96%)] relative overflow-hidden"
    >
      {/* Decorative rings */}
      <div className="absolute -top-60 -left-60 w-[600px] h-[600px] rounded-full border border-black/[0.05] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[480px] h-[480px] rounded-full border border-black/[0.05] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-36 relative z-10">

        {/* Heading */}
        <div className="mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="text-[10.5px] uppercase tracking-[0.28em] text-[hsl(162,38%,52%)] mb-5"
          >
            Get in touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="font-serif font-light text-[hsl(220,15%,12%)] leading-[1.03]"
            style={{ fontSize: "clamp(2.6rem,6vw,5rem)" }}
          >
            Begin{" "}
            <em className="italic text-[hsl(162,38%,52%)]">here.</em>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-16 lg:gap-24 items-start">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease }}
          >
            <p className="text-[15px] leading-[1.9] text-[hsl(220,10%,40%)] font-light mb-12">
              Whether it's a routine check, a second opinion, or a complete smile transformation —
              we'd love to meet you.
            </p>

            <div className="space-y-0 divide-y divide-black/[0.08]">
              {[
                { label: "Address", lines: ["888, Niti Khand I", "Indirapuram, Ghaziabad 201014"] },
                { label: "Hours", lines: ["Tue – Sat · 10 AM – 8 PM", "Sunday · 10 AM – 2 PM", "Monday · Closed"] },
                { label: "Phone", lines: ["+91 97176 85065"], href: "tel:+919717685065" },
                { label: "Email", lines: ["drmadhureemachopra@gmail.com"], href: "mailto:drmadhureemachopra@gmail.com" },
              ].map((item) => (
                <div key={item.label} className="flex gap-8 items-start py-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[hsl(220,10%,55%)] w-14 flex-shrink-0 pt-0.5">
                    {item.label}
                  </span>
                  <div>
                    {item.href ? (
                      <a href={item.href} className="group">
                        {item.lines.map((l, j) => (
                          <p key={j} className="text-[13.5px] font-light text-[hsl(220,10%,35%)] group-hover:text-[hsl(162,38%,38%)] transition-colors leading-[1.75]">{l}</p>
                        ))}
                      </a>
                    ) : (
                      item.lines.map((l, j) => (
                        <p key={j} className="text-[13.5px] font-light text-[hsl(220,10%,35%)] leading-[1.75]">{l}</p>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/919717685065"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 border border-black/10 hover:border-[hsl(162,38%,48%)]/60 rounded-full px-5 py-3 group transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[hsl(162,38%,52%)] fill-current flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="text-[12.5px] font-light text-[hsl(220,10%,45%)] group-hover:text-[hsl(220,10%,20%)] transition-colors">Chat on WhatsApp</span>
              <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3 text-black/25 group-hover:translate-x-0.5 transition-transform">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.1, ease }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="border border-black/10 rounded-3xl p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.1, stiffness: 200, damping: 16 }}
                    className="w-14 h-14 rounded-full border border-[hsl(162,38%,48%)]/30 flex items-center justify-center mx-auto mb-6"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[hsl(162,38%,52%)]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </motion.div>
                  <p className="font-serif text-2xl font-light text-[hsl(220,15%,12%)] mb-2">Thank you.</p>
                  <p className="text-[13.5px] text-[hsl(220,10%,45%)] font-light leading-relaxed max-w-xs mx-auto">
                    We'll be in touch within 24 hours to confirm your appointment.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handle}
                  className="space-y-7"
                >
                  {/* Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-7">
                    {[
                      { id: "name", label: "Full Name", type: "text", required: true },
                      { id: "phone", label: "Phone", type: "tel", required: true },
                    ].map((f) => (
                      <div key={f.id} className="relative">
                        <motion.label
                          animate={{
                            y: focused === f.id || (form as Record<string,string>)[f.id] ? -20 : 0,
                            scale: focused === f.id || (form as Record<string,string>)[f.id] ? 0.8 : 1,
                            color: focused === f.id ? "hsl(162,38%,52%)" : "rgba(255,255,255,0.28)",
                          }}
                          transition={{ duration: 0.17 }}
                          className="absolute left-0 top-3 origin-left text-[13px] tracking-wide pointer-events-none text-[hsl(220,10%,45%)]"
                        >
                          {f.label}{f.required && <span className="text-[hsl(162,38%,52%)] ml-0.5">*</span>}
                        </motion.label>
                        <input
                          type={f.type}
                          required={f.required}
                          value={(form as Record<string,string>)[f.id]}
                          onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                          onFocus={() => setFocused(f.id)}
                          onBlur={() => setFocused(null)}
                          className="w-full bg-transparent pt-5 pb-2 text-[14px] font-light text-[hsl(220,15%,12%)] outline-none"
                        />
                        <div className={`h-px w-full transition-colors duration-200 ${focused === f.id ? "bg-[hsl(162,38%,42%)]" : "bg-black/12"}`} />
                      </div>
                    ))}
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <motion.label
                      animate={{
                        y: focused === "email" || form.email ? -20 : 0,
                        scale: focused === "email" || form.email ? 0.8 : 1,
                        color: focused === "email" ? "hsl(162,38%,38%)" : "hsl(220,10%,45%)",
                      }}
                      transition={{ duration: 0.17 }}
                      className="absolute left-0 top-3 origin-left text-[13px] tracking-wide pointer-events-none"
                    >
                      Email address
                    </motion.label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent pt-5 pb-2 text-[14px] font-light text-[hsl(220,15%,12%)] outline-none"
                    />
                    <div className={`h-px w-full transition-colors duration-200 ${focused === "email" ? "bg-[hsl(162,38%,42%)]" : "bg-black/12"}`} />
                  </div>

                  {/* Service chips */}
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[hsl(220,10%,55%)] mb-4">Service</p>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, service: form.service === s ? "" : s })}
                          className={`text-[11.5px] px-4 py-2 rounded-full border transition-all duration-200 ${
                            form.service === s
                              ? "bg-[hsl(162,38%,38%)] border-[hsl(162,38%,38%)] text-white"
                              : "border-black/10 text-[hsl(220,10%,45%)] hover:border-[hsl(162,38%,38%)]/50 hover:text-[hsl(220,10%,20%)]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <motion.label
                      animate={{
                        y: focused === "message" || form.message ? -20 : 0,
                        scale: focused === "message" || form.message ? 0.8 : 1,
                        color: focused === "message" ? "hsl(162,38%,38%)" : "hsl(220,10%,45%)",
                      }}
                      transition={{ duration: 0.17 }}
                      className="absolute left-0 top-3 origin-left text-[13px] tracking-wide pointer-events-none"
                    >
                      Anything to add (optional)
                    </motion.label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent pt-5 pb-2 text-[14px] font-light text-[hsl(220,15%,12%)] outline-none resize-none"
                    />
                    <div className={`h-px w-full transition-colors duration-200 ${focused === "message" ? "bg-[hsl(162,38%,42%)]" : "bg-black/12"}`} />
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      className="group w-full border border-black/15 hover:border-black/30 text-[hsl(220,15%,12%)] text-[13px] font-light tracking-wide py-4 rounded-full transition-all duration-200 flex items-center justify-center gap-3 hover:bg-black/5"
                    >
                      Request Appointment
                      <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200">
                        <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <p className="text-center text-[11px] text-[hsl(220,10%,60%)] font-light mt-4 tracking-wide">
                      No spam. We respond within 24 hours.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
