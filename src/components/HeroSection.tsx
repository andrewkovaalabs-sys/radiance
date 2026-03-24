import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const ease = [0.22, 1, 0.36, 1];

// Only the new real clinic photos — ordered for best visual flow
const slides = [
  { src: "/gallery/gallery-13.png" }, // reception — Radiance Dental signage
  { src: "/gallery/gallery-10.png" }, // cherry blossom treatment room
  { src: "/gallery/gallery-11.png" }, // forest ceiling treatment room
  { src: "/gallery/gallery-12.png" }, // premium washroom — naturally dark
  { src: "/gallery/gallery-14.png" }, // kids play area
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-[88vh] flex flex-col overflow-hidden bg-[hsl(25,20%,12%)]">

      {/* Crossfading photos */}
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].src}
            alt="Radiance Dental"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
        </motion.div>
      </AnimatePresence>

      {/* Minimal overlays — let photos live */}
      {/* Very light scrim — just enough for text shadow to do the work */}
      <div className="absolute inset-0 bg-black/22" />
      {/* Top nav area darkens slightly */}
      <div className="absolute top-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 100%)" }} />
      {/* Page merge at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: "linear-gradient(to top, hsl(40,20%,98%) 0%, transparent 100%)" }} />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center flex-1 max-w-4xl mx-auto w-full px-6 lg:px-10 pt-32 pb-32">

        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease }}
          className="mb-8"
        >
          <span
            className="inline-flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.28em] text-white border border-white/30 rounded-full px-5 py-2 bg-black/15 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(162,55%,62%)]" />
            Specialist Dental Care · Indirapuram
          </span>
        </motion.div>

        {/* Headline — sharp white with text shadow so it always pops */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.42, ease }}
          className="font-serif font-light text-white leading-[1.06] tracking-[-0.01em]"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 5rem)",
            textShadow: "0 2px 24px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.4)",
          }}
        >
          Where exceptional care
          <br />
          meets a{" "}
          <em
            className="not-italic font-serif italic"
            style={{ color: "hsl(162,55%,72%)", textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
          >
            calming
          </em>{" "}
          space.
        </motion.h1>

        {/* Thin decorative rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.78, ease }}
          className="mt-8 mb-7 w-10 h-px bg-white/40 origin-center"
        />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.82, ease }}
          className="text-[15px] leading-[1.85] text-white max-w-[30rem] font-light"
          style={{ textShadow: "0 1px 12px rgba(0,0,0,0.55)" }}
        >
          Led by Dr. Madhureema Chopra — a specialist-led practice in Indirapuram
          built around your comfort, your time, and your smile.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-[hsl(220,15%,11%)] text-[13px] font-medium tracking-wide px-8 py-3.5 rounded-full hover:bg-[hsl(162,45%,92%)] transition-colors duration-200"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.25)" }}
          >
            Book a consultation
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center text-white text-[13px] font-light tracking-wide px-8 py-3.5 rounded-full border border-white/40 hover:border-white/70 hover:bg-white/10 backdrop-blur-sm transition-all duration-200"
          >
            Our services
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.25 }}
          className="mt-12 pt-6 border-t border-white/20 flex flex-wrap justify-center gap-x-12 gap-y-3 w-full max-w-sm"
        >
          {[
            { n: "12+", label: "Years in practice" },
            { n: "8,000+", label: "Patients treated" },
            { n: "4.9★", label: "Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p
                className="font-serif text-[1.55rem] font-light text-white leading-none"
                style={{ textShadow: "0 1px 10px rgba(0,0,0,0.4)" }}
              >{s.n}</p>
              <p className="text-[10px] text-white/70 mt-1.5 tracking-wide uppercase">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Before & After floating card */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 1.45, ease }}
        className="absolute bottom-28 right-6 lg:right-14 z-10 hidden md:block"
      >
        <Link
          to="/gallery"
          className="group flex items-center gap-3 bg-black/30 hover:bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 transition-all duration-300"
        >
          <div className="flex items-center gap-1">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden">
              <img src="/gallery/gallery-06.jpeg" alt="Before" className="w-full h-full object-cover object-top" />
              <span className="absolute bottom-0 inset-x-0 text-center text-white text-[8px] bg-black/50 py-0.5">Before</span>
            </div>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="text-white/50 flex-shrink-0">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="relative w-10 h-10 rounded-lg overflow-hidden">
              <img src="/gallery/gallery-05.jpeg" alt="After" className="w-full h-full object-cover object-top" />
              <span className="absolute bottom-0 inset-x-0 text-center text-white text-[8px] bg-[hsl(162,45%,30%)]/80 py-0.5">After</span>
            </div>
          </div>
          <div>
            <p className="text-white text-[12px] font-medium leading-tight" style={{ textShadow: "0 1px 6px rgba(0,0,0,0.4)" }}>Smile Transformations</p>
            <p className="text-white/55 text-[10.5px] mt-0.5 group-hover:text-[hsl(162,55%,68%)] transition-colors">View before & after →</p>
          </div>
        </Link>
      </motion.div>

      {/* Slide dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2"
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/40 hover:bg-white/65"
            }`}
          />
        ))}
      </motion.div>

    </section>
  );
};

export default HeroSection;
