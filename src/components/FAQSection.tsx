import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What should I expect at my first visit?",
    a: "Your first visit includes a comprehensive oral examination, digital X-rays, and a 45-minute consultation with Dr. Madhureema. We'll discuss your dental history, concerns, and goals before creating a personalised treatment plan. No treatment is performed on the first visit unless it's an emergency.",
  },
  {
    q: "Do you treat dental emergencies?",
    a: "Yes. We reserve time each day for emergency cases including severe toothache, knocked-out teeth, broken restorations, and dental trauma. Call our emergency line and we'll accommodate you the same day whenever possible.",
  },
  {
    q: "How long does a dental implant procedure take?",
    a: "The surgical placement typically takes 30–60 minutes per implant. However, the complete process — from planning to final crown — spans 3–6 months to allow for proper bone integration.",
  },
  {
    q: "Is teeth whitening safe?",
    a: "Professional teeth whitening under clinical supervision is very safe. We assess your enamel health and gum condition before recommending treatment, and customise the concentration to minimise sensitivity.",
  },
  {
    q: "What insurance plans do you accept?",
    a: "We accept all major dental insurance plans. Our team will verify your coverage before treatment. For patients without insurance, we offer transparent pricing and flexible EMI options.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "We recommend a check-up and professional cleaning every six months for most patients. Those with gum disease or complex restorations may benefit from visits every 3–4 months.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-[hsl(220,15%,11%)] py-24 lg:py-32" style={{ scrollMarginTop: "72px" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">

          {/* Left — sticky header */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,40%,55%)] mb-4"
            >
              FAQ
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] font-light text-white leading-[1.06]"
            >
              Common
              <br />
              questions.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-5 text-[14px] text-[hsl(220,8%,52%)] font-light leading-[1.75]"
            >
              Can't find what you're looking for?{" "}
              <a href="/contact" className="text-[hsl(162,40%,55%)] hover:text-[hsl(162,40%,65%)] transition-colors">
                Get in touch.
              </a>
            </motion.p>
          </div>

          {/* Right — accordion */}
          <div className="divide-y divide-white/8">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left group"
                >
                  <span className="font-serif text-[1.1rem] font-light text-white group-hover:text-[hsl(162,40%,65%)] transition-colors leading-snug">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex-shrink-0 mt-1 text-[hsl(162,40%,55%)] text-xl leading-none"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[14px] leading-[1.8] text-[hsl(220,8%,52%)] font-light max-w-lg">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
