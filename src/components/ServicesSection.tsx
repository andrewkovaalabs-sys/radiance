import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  {
    num: "01",
    name: "Dental Implants",
    summary: "Precision-guided implant solutions using 3D CBCT planning. From single-tooth replacement to full-arch All-on-4 restorations.",
    tags: ["Single Implants", "All-on-4 / All-on-6", "Bone Grafting"],
  },
  {
    num: "02",
    name: "Digital Radiography",
    summary: "Instant, low-radiation digital X-rays for precise diagnosis — no waiting, no film, and a fraction of traditional radiation exposure.",
    tags: ["Digital X-Rays", "Low Radiation", "Instant Results"],
  },
  {
    num: "03",
    name: "Orthodontics",
    summary: "Metal, ceramic, and self-ligating braces for patients of every age, precisely planned for lasting alignment and a confident smile.",
    tags: ["Metal Braces", "Ceramic Braces", "Self-Ligating", "Retainers"],
  },
  {
    num: "04",
    name: "Clear Aligners",
    summary: "Virtually invisible clear aligner therapy — discreet, removable, and precisely calibrated to your smile goals.",
    tags: ["Clear Aligners", "Teen Aligners", "Refinements"],
  },
  {
    num: "05",
    name: "Cosmetic Dentistry",
    summary: "Veneers, whitening, and digital smile design that honour the natural character of your face and give you genuine confidence.",
    tags: ["Porcelain Veneers", "Teeth Whitening", "Smile Makeover", "Bonding"],
  },
  {
    num: "06",
    name: "Laser Treatments",
    summary: "Soft-tissue laser treatments for gum contouring, cavity detection, and virtually painless minor procedures.",
    tags: ["Gum Contouring", "Cavity Detection", "Soft Tissue Surgery"],
  },
  {
    num: "07",
    name: "Root Canal Treatment",
    summary: "Performed under magnification with rotary instrumentation — thorough, comfortable, and completed with bioactive materials.",
    tags: ["Root Canal", "Re-treatment", "Pulp Capping", "MTA / Biodentin"],
  },
  {
    num: "08",
    name: "Paediatric Dentistry",
    summary: "Gentle, child-friendly care that builds a foundation of trust and healthy habits from the very first visit.",
    tags: ["First Visit", "Preventive Care", "Sealants", "Fluoride"],
  },
  {
    num: "09",
    name: "Wisdom Teeth Extractions",
    summary: "Safe, surgical removal of impacted or problematic wisdom teeth under local or general anaesthesia, with thorough aftercare.",
    tags: ["Simple Extractions", "Surgical Removal", "Impacted Teeth"],
  },
  {
    num: "10",
    name: "Gum Treatments",
    summary: "Comprehensive periodontal care — from deep cleaning to surgical intervention — for long-term gum health and stability.",
    tags: ["Scaling & Root Planing", "Flap Surgery", "Bone Grafts", "Maintenance"],
  },
  {
    num: "11",
    name: "Crowns & Bridges",
    summary: "Custom-crafted crowns and bridges that restore function and appearance with lasting, natural-looking precision results.",
    tags: ["Porcelain Crowns", "Zirconia Crowns", "Fixed Bridges", "CAD/CAM"],
  },
];

const INTERVAL = 3400;

const mod = (n: number, m: number) => ((n % m) + m) % m;

const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const dragStart = useRef<number | null>(null);
  const total = services.length;

  const go = (next: number, d: number) => {
    setDir(d);
    setActive(mod(next, total));
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(active + 1, 1), INTERVAL);
    return () => clearInterval(id);
  }, [active, paused]);

  // Left, Centre (featured), Right
  const indices = [mod(active - 1, total), active, mod(active + 1, total)];

  return (
    <section
      id="services"
      className="bg-[hsl(220,16%,10%)] py-24 lg:py-32 overflow-hidden"
      style={{ scrollMarginTop: "72px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[10.5px] uppercase tracking-[0.28em] text-white/30 mb-4"
            >
              What we offer
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-light text-white leading-[1.05]"
            >
              Every treatment,{" "}
              <em className="italic text-white/45">considered.</em>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-5"
          >
            <span className="text-[12px] text-white/18 tabular-nums tracking-widest">
              <span className="text-white/45">{String(active + 1).padStart(2, "0")}</span>
              {" / "}{String(total).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              {[{ d: -1, path: "M7.5 2L3.5 6l4 4" }, { d: 1, path: "M4.5 2l4 4-4 4" }].map(({ d, path }) => (
                <button
                  key={d}
                  onClick={() => go(active + d, d)}
                  className="w-9 h-9 rounded-full border border-white/[0.09] flex items-center justify-center hover:border-white/20 hover:bg-white/[0.04] transition-all duration-200"
                >
                  <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 text-white/35">
                    <path d={path} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              ))}
            </div>
            <Link to="/services" className="hidden md:block text-[11px] text-white/20 hover:text-white/45 transition-colors tracking-[0.14em] uppercase">
              View all →
            </Link>
          </motion.div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-px bg-white/[0.05] mb-12 relative rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-white/20 transition-all duration-500 ease-out"
            style={{ width: `${((active + 1) / total) * 100}%` }}
          />
          {!paused && (
            <motion.div
              key={active}
              className="absolute top-0 left-0 h-full bg-white/10"
              style={{ width: `${((active) / total) * 100}%` }}
              animate={{ width: `${((active + 1) / total) * 100}%` }}
              transition={{ duration: INTERVAL / 1000, ease: "linear" }}
            />
          )}
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center cursor-grab active:cursor-grabbing"
          onMouseDown={(e) => { dragStart.current = e.clientX; }}
          onMouseUp={(e) => {
            if (dragStart.current === null) return;
            const delta = dragStart.current - e.clientX;
            if (delta > 50) go(active + 1, 1);
            else if (delta < -50) go(active - 1, -1);
            dragStart.current = null;
          }}
          onTouchStart={(e) => { dragStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (dragStart.current === null) return;
            const delta = dragStart.current - e.changedTouches[0].clientX;
            if (delta > 40) go(active + 1, 1);
            else if (delta < -40) go(active - 1, -1);
            dragStart.current = null;
          }}
        >
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            {indices.map((idx, pos) => {
              const s = services[idx];
              const isFeatured = pos === 1;
              return (
                <motion.div
                  key={`${idx}-${active}`}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 70, scale: 0.95 }}
                  animate={{
                    opacity: isFeatured ? 1 : 0.45,
                    x: 0,
                    scale: isFeatured ? 1 : 0.94,
                  }}
                  exit={{ opacity: 0, x: dir * -70, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: pos * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  style={isFeatured ? {
                    background: "rgba(255,255,255,0.07)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(255,255,255,0.13)",
                    boxShadow: "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
                  } : {
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                  className={`relative flex flex-col rounded-2xl p-8 select-none transition-all duration-300 ${isFeatured ? "min-h-[360px]" : "min-h-[300px]"}`}
                >
                  {/* Number */}
                  <span className={`font-serif tabular-nums font-light text-[11px] ${isFeatured ? "text-white/30" : "text-white/15"}`}>
                    {s.num}
                  </span>

                  {/* Name */}
                  <h3 className={`font-serif font-light leading-snug mt-10 mb-4 ${isFeatured ? "text-[hsl(36,30%,94%)] text-[1.35rem]" : "text-white/40 text-[1.15rem]"}`}>
                    {s.name}
                  </h3>

                  {/* Summary — only featured */}
                  {isFeatured && (
                    <p className="text-[13px] leading-[1.9] font-light text-white/45 flex-1 mb-7">
                      {s.summary}
                    </p>
                  )}

                  {/* Tags */}
                  <div className={`flex flex-wrap gap-1.5 ${!isFeatured ? "mt-auto" : ""}`}>
                    {(isFeatured ? s.tags : s.tags.slice(0, 2)).map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10.5px] tracking-wide px-2.5 py-1 rounded-full border ${
                          isFeatured
                            ? "border-white/[0.14] text-white/45 bg-white/[0.04]"
                            : "border-white/[0.06] text-white/18"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center gap-1.5 mt-10 justify-center">
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > active ? 1 : -1)}
              className={`rounded-full transition-all duration-300 ${
                i === active ? "w-5 h-1 bg-white/40" : "w-1 h-1 bg-white/12 hover:bg-white/25"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
