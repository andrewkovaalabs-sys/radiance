import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  };

  const Field = ({ id, label, required = false, children }: { id: string; label: string; required?: boolean; children: React.ReactNode }) => (
    <div className="relative">
      <motion.label
        animate={{ y: focused === id || (form as Record<string,string>)[id] ? -22 : 0, scale: focused === id || (form as Record<string,string>)[id] ? 0.82 : 1, color: focused === id ? "hsl(162,38%,48%)" : "hsl(220,8%,55%)" }}
        transition={{ duration: 0.18 }}
        className="absolute left-0 top-3.5 origin-left text-[13px] tracking-wide pointer-events-none"
        style={{ transformOrigin: "left center" }}
      >
        {label}{required && <span className="text-[hsl(162,38%,48%)] ml-0.5">*</span>}
      </motion.label>
      {children}
      <div className={`absolute bottom-0 left-0 right-0 h-px transition-all duration-300 ${focused === id ? "bg-[hsl(162,38%,48%)] scale-x-100" : "bg-[hsl(220,10%,82%)] scale-x-100"}`} />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused === id ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-[hsl(162,38%,48%)] origin-left"
      />
    </div>
  );

  const inputClass = "w-full bg-transparent pt-5 pb-2 text-[14.5px] font-light text-[hsl(220,15%,11%)] outline-none placeholder:text-transparent";

  return (
    <div className="bg-[hsl(40,20%,98%)] min-h-screen">
      <Header />

      {/* Hero band — dark */}
      <section className="bg-[hsl(220,15%,11%)] pt-36 pb-20 px-6 lg:px-10 overflow-hidden relative">
        {/* Decorative circle */}
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-[320px] h-[320px] rounded-full border border-white/5 pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="text-[10.5px] uppercase tracking-[0.28em] text-[hsl(162,38%,52%)] mb-6"
          >
            Get in touch
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="font-serif font-light text-white leading-[1.02]"
            style={{ fontSize: "clamp(3.2rem,8vw,6.5rem)" }}
          >
            Begin<br />
            <em className="italic text-[hsl(162,38%,52%)]">here.</em>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-8 w-12 h-px bg-white/20 origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="mt-7 text-[15px] leading-[1.85] text-white/50 font-light max-w-md"
          >
            Whether you're seeking a second opinion, a routine check, or a complete
            smile transformation — we welcome you.
          </motion.p>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-16 lg:gap-24 items-start">

          {/* Left — Info */}
          <div>
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-2xl overflow-hidden mb-12"
              style={{ height: 240 }}
            >
              <iframe
                title="Radiance Dental location"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) contrast(1.05)" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=888,+Niti+Khand+I,+Indirapuram,+Ghaziabad,+Uttar+Pradesh+201014&output=embed"
              />
              {/* Pin label */}
              <div className="absolute bottom-4 left-4 bg-[hsl(220,15%,11%)] text-white text-[11.5px] font-light tracking-wide px-4 py-2 rounded-full shadow-lg">
                Radiance Dental · Indirapuram
              </div>
            </motion.div>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-0 divide-y divide-[hsl(220,10%,90%)]"
            >
              {[
                {
                  label: "Address",
                  lines: ["888, Niti Khand I", "Indirapuram, Ghaziabad 201014"],
                },
                {
                  label: "Hours",
                  lines: ["Tue – Sat  ·  10 AM – 8 PM", "Sunday  ·  10 AM – 2 PM", "Monday  ·  Closed"],
                },
                {
                  label: "Phone",
                  lines: ["+91 97176 85065", "0120 414 1008"],
                  href: "tel:+919717685065",
                },
                {
                  label: "Email",
                  lines: ["drmadhureemachopra@gmail.com"],
                  href: "mailto:drmadhureemachopra@gmail.com",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex gap-8 items-start py-5"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[hsl(220,8%,55%)] w-14 flex-shrink-0 pt-0.5">
                    {item.label}
                  </span>
                  <div>
                    {item.href ? (
                      <a href={item.href} className="group">
                        {item.lines.map((l, j) => (
                          <p key={j} className="text-[13.5px] font-light text-[hsl(220,15%,15%)] group-hover:text-[hsl(162,38%,38%)] transition-colors leading-[1.7]">
                            {l}
                          </p>
                        ))}
                      </a>
                    ) : (
                      item.lines.map((l, j) => (
                        <p key={j} className="text-[13.5px] font-light text-[hsl(220,15%,15%)] leading-[1.7]">{l}</p>
                      ))
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/919717685065"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex items-center gap-3.5 bg-[hsl(133,44%,94%)] border border-[hsl(133,44%,82%)] rounded-2xl px-5 py-4 hover:bg-[hsl(133,44%,90%)] transition-colors group w-fit"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[hsl(133,44%,38%)] fill-current flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <p className="text-[12.5px] font-medium text-[hsl(133,44%,28%)] leading-none mb-0.5">Chat on WhatsApp</p>
                <p className="text-[11px] text-[hsl(133,44%,38%)] font-light">Usually replies in minutes</p>
              </div>
              <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 text-[hsl(133,44%,38%)] ml-1 group-hover:translate-x-0.5 transition-transform">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.a>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            id="appointment"
          >
            {/* Form header */}
            <div className="mb-10">
              <p className="text-[10.5px] uppercase tracking-[0.26em] text-[hsl(162,38%,42%)] mb-3">Appointments</p>
              <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-light text-[hsl(220,15%,11%)] leading-[1.08]">
                Request a visit
              </h2>
              <p className="text-[13.5px] text-[hsl(220,8%,52%)] font-light mt-2.5 leading-relaxed">
                Fill in the form and we'll confirm within 24 hours.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="bg-[hsl(220,15%,11%)] rounded-3xl p-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.1, stiffness: 200, damping: 16 }}
                    className="w-14 h-14 rounded-full border border-[hsl(162,38%,48%)]/40 flex items-center justify-center mx-auto mb-6"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[hsl(162,38%,52%)]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </motion.div>
                  <p className="font-serif text-2xl font-light text-white mb-2">Thank you.</p>
                  <p className="text-[13.5px] text-white/45 font-light leading-relaxed max-w-xs mx-auto">
                    We've received your request and will be in touch within 24 hours to confirm.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handle}
                  className="space-y-8"
                >
                  {/* Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-8">
                    <Field id="name" label="Full Name" required>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        className={inputClass}
                      />
                    </Field>
                    <Field id="phone" label="Phone" required>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        onFocus={() => setFocused("phone")}
                        onBlur={() => setFocused(null)}
                        className={inputClass}
                      />
                    </Field>
                  </div>

                  <Field id="email" label="Email address">
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      className={inputClass}
                    />
                  </Field>

                  {/* Service chips */}
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-[hsl(220,8%,55%)] mb-4">Service</p>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, service: form.service === s ? "" : s })}
                          className={`text-[12px] px-4 py-2 rounded-full border transition-all duration-200 ${
                            form.service === s
                              ? "bg-[hsl(162,38%,38%)] border-[hsl(162,38%,38%)] text-white"
                              : "border-[hsl(220,10%,84%)] text-[hsl(220,8%,45%)] hover:border-[hsl(162,38%,52%)] hover:text-[hsl(162,38%,38%)]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Field id="message" label="Anything to add (optional)">
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      className={`${inputClass} resize-none`}
                    />
                  </Field>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group w-full bg-[hsl(220,15%,11%)] text-white text-[13px] font-medium tracking-wide py-4 rounded-full hover:bg-[hsl(220,15%,8%)] transition-all duration-200 flex items-center justify-center gap-3"
                    >
                      Request Appointment
                      <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200">
                        <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <p className="text-center text-[11.5px] text-[hsl(220,8%,60%)] font-light mt-4">
                      We respect your privacy — no spam, ever.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
