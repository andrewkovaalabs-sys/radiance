import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "I had avoided the dentist for years out of fear. Dr. Madhureema changed that entirely. The calm of the space, the patience — it felt less like a procedure and more like being cared for.",
    name: "Ananya S.",
    treatment: "Full Mouth Rehabilitation",
  },
  {
    quote: "The attention to detail is unlike anything I've experienced. My smile doesn't just look better — it feels considered, like every decision was made with intention.",
    name: "Rohan K.",
    treatment: "Porcelain Veneers",
  },
  {
    quote: "Walking into Radiance feels like stepping into a different world. There is no rush, no clinical coldness. Just warmth and extraordinary skill.",
    name: "Priya M.",
    treatment: "Preventive Care",
  },
  {
    quote: "After a complicated implant procedure elsewhere went wrong, Dr. Madhureema corrected everything with such composure and skill. I trust her completely.",
    name: "Vikram D.",
    treatment: "Implant Revision",
  },
  {
    quote: "My children actually look forward to their dental visits now. That says everything about the kind of environment she's created here.",
    name: "Neha T.",
    treatment: "Pediatric Dentistry",
  },
];

const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="py-24 lg:py-36 bg-[hsl(40,20%,98%)]" style={{ scrollMarginTop: "72px" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-4"
          >
            Patient stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-[hsl(220,15%,11%)] leading-[1.05]"
          >
            In their own words.
          </motion.h2>
        </div>

        {/* Featured quote — centred */}
        <div className="flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-2xl"
            >
              <blockquote>
                {/* Quote with opening/closing marks */}
                <p className="font-serif text-[clamp(1.25rem,2.6vw,1.85rem)] font-light text-[hsl(220,15%,18%)] leading-[1.65] italic">
                  <span
                    className="font-serif not-italic text-[hsl(162,28%,38%)]/35 select-none"
                    style={{ fontSize: "1.6em", lineHeight: 0, verticalAlign: "-0.25em", marginRight: "0.1em" }}
                    aria-hidden
                  >{"\u201C"}</span>
                  {testimonials[active].quote}
                  <span
                    className="font-serif not-italic text-[hsl(162,28%,38%)]/35 select-none"
                    style={{ fontSize: "1.6em", lineHeight: 0, verticalAlign: "-0.25em", marginLeft: "0.1em" }}
                    aria-hidden
                  >{"\u201D"}</span>
                </p>

                {/* Attribution */}
                <footer className="mt-8 flex flex-col items-center gap-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[hsl(162,28%,38%)] flex items-center justify-center flex-shrink-0">
                      <span className="font-serif text-white text-sm font-light">
                        {testimonials[active].name.charAt(0)}
                      </span>
                    </div>
                    <p className="text-[13px] font-medium text-[hsl(220,15%,11%)]">
                      {testimonials[active].name}
                    </p>
                  </div>
                  <p className="text-[12px] text-[hsl(162,28%,42%)]">
                    {testimonials[active].treatment}
                  </p>
                  {/* Stars */}
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-[hsl(162,28%,38%)]" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </footer>
              </blockquote>
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next navigation */}
          <div className="flex items-center gap-6 mt-12">
            <button
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-[hsl(220,10%,82%)] flex items-center justify-center text-[hsl(220,8%,52%)] hover:border-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,38%)] transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            {/* Dot indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-250 ${
                    i === active
                      ? "w-5 h-2 bg-[hsl(162,28%,38%)]"
                      : "w-2 h-2 bg-[hsl(220,10%,82%)] hover:bg-[hsl(162,28%,55%)]"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setActive((active + 1) % testimonials.length)}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-[hsl(220,10%,82%)] flex items-center justify-center text-[hsl(220,8%,52%)] hover:border-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,38%)] transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
