import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import toolsDetail from "@/assets/tools-detail.jpg";

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.65 },
};

const categories = ["All", "Restorative", "Cosmetic", "Orthodontics", "Surgical", "Prevention"];

const services = [
  {
    num: "01",
    name: "Dental Implants",
    category: "Restorative",
    description:
      "Precision-guided implant solutions using 3D CBCT planning and surgical guides. From single-tooth replacement to full-arch All-on-4 and All-on-6 restorations — designed to look, feel, and function like natural teeth.",
    details: ["Single Tooth Implants", "All-on-4 / All-on-6", "Bone Grafting", "Sinus Lift Procedures"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2C8 2 6 5 6 8c0 2 1 3.5 2 5l1 7h6l1-7c1-1.5 2-3 2-5 0-3-2-6-6-6z" />
        <path d="M9 15h6" />
      </svg>
    ),
  },
  {
    num: "02",
    name: "Digital Intra Oral Radiography",
    category: "Prevention",
    description:
      "Instant, low-radiation digital X-rays that provide crystal-clear diagnostic images without the wait of traditional film — a fraction of conventional radiation exposure with dramatically sharper detail.",
    details: ["Digital X-Rays", "Low Radiation", "Instant Results", "Precise Diagnosis"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 8v1M12 15v1M8 12h1M15 12h1" />
      </svg>
    ),
  },
  {
    num: "03",
    name: "Orthodontics (Braces)",
    category: "Orthodontics",
    description:
      "Metal, ceramic, and self-ligating braces for children, teens, and adults. Every case is precisely planned for functional alignment, a confident smile, and results built to last.",
    details: ["Metal Braces", "Ceramic Braces", "Self-Ligating", "Retainers"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M4 8h16" />
        <path d="M4 12h16" />
        <path d="M6 8v8" />
        <path d="M10 8v8" />
        <path d="M14 8v8" />
        <path d="M18 8v8" />
      </svg>
    ),
  },
  {
    num: "04",
    name: "Clear Aligners",
    category: "Orthodontics",
    description:
      "Virtually invisible clear aligner therapy — removable, discreet, and precisely calibrated to guide your teeth into alignment at every stage of treatment.",
    details: ["Clear Aligners", "Teen Aligners", "Refinements Included", "Retention"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 12C3 7 7 4 12 4s9 3 9 8-4 8-9 8" />
        <path d="M3 12c0 2 1.5 4 4 5" />
        <path d="M9 20c1 .5 2 .5 3 0" />
      </svg>
    ),
  },
  {
    num: "05",
    name: "Cosmetic Dentistry",
    category: "Cosmetic",
    description:
      "Porcelain veneers, professional whitening, and digital smile design that honours the natural proportions of your face. Preview your result before treatment begins.",
    details: ["Porcelain Veneers", "Teeth Whitening", "Smile Makeover", "Composite Bonding"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 3C8 3 5 6.5 5 9c0 5 7 12 7 12s7-7 7-12c0-2.5-3-6-7-6z" />
        <path d="M9 9.5c.5 1 1.5 1.5 3 1.5s2.5-.5 3-1.5" />
      </svg>
    ),
  },
  {
    num: "06",
    name: "Laser Dentistry",
    category: "Cosmetic",
    description:
      "Soft-tissue laser treatments for gum contouring, cavity detection, frenectomies, and a range of minor oral procedures — precise, fast healing, and with minimal discomfort.",
    details: ["Gum Contouring", "Cavity Detection", "Soft Tissue Surgery", "Frenectomy"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 3H5a2 2 0 0 0-2 2v4" />
        <path d="M15 3h4a2 2 0 0 1 2 2v4" />
        <path d="M3 15v4a2 2 0 0 0 2 2h4" />
        <path d="M15 21h4a2 2 0 0 0 2-2v-4" />
        <line x1="9" y1="12" x2="15" y2="12" />
        <line x1="12" y1="9" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    num: "07",
    name: "Root Canal Treatment",
    category: "Restorative",
    description:
      "Root canal procedures performed under magnification using rotary instrumentation and bioactive materials like MTA and Biodentin. Re-treatment and apicoectomy also available.",
    details: ["Root Canal", "Re-treatment", "Apicoectomy", "Pulp Capping"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2v10" />
        <path d="M8 6C6 8 5 10 5 13c0 4 3 7 7 7s7-3 7-7c0-3-1-5-3-7" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    num: "08",
    name: "Paediatric Dentistry",
    category: "Prevention",
    description:
      "Gentle, child-friendly care in a warm and reassuring environment. We make every visit positive so that good dental habits start early and last a lifetime.",
    details: ["First Dental Visit", "Preventive Care", "Fluoride & Sealants", "Early Orthodontics"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="8" r="4" />
        <path d="M8 14c-3 1-5 3-5 6h18c0-3-2-5-5-6" />
      </svg>
    ),
  },
  {
    num: "09",
    name: "Wisdom Teeth Extractions",
    category: "Surgical",
    description:
      "Safe, surgical removal of impacted or problematic wisdom teeth. Procedures performed under local or general anaesthesia by our maxillofacial surgeon for a smooth recovery.",
    details: ["Simple Extractions", "Surgical Removal", "Impacted Teeth", "General Anaesthesia"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 3h6l2 4H7L9 3z" />
        <path d="M7 7c0 6 1 11 5 14 4-3 5-8 5-14" />
      </svg>
    ),
  },
  {
    num: "10",
    name: "Gum Treatments",
    category: "Surgical",
    description:
      "Comprehensive periodontal care from deep cleaning and scaling to flap surgery and bone grafting — arresting gum disease and restoring long-term oral health at its foundation.",
    details: ["Scaling & Root Planing", "Flap Surgery", "Bone Grafts", "Periodontal Maintenance"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 18c3-6 5-9 9-9s6 3 9 9" />
        <path d="M7 18c2-4 3-6 5-6s3 2 5 6" />
      </svg>
    ),
  },
  {
    num: "11",
    name: "Crowns & Bridges",
    category: "Restorative",
    description:
      "Custom-fabricated crowns and fixed bridges that restore function, strength, and natural appearance using the latest CAD/CAM and zirconia technology — built to last decades.",
    details: ["Porcelain Crowns", "Zirconia Crowns", "Fixed Bridges", "CAD/CAM Fabrication"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M2 20h20" />
        <path d="M4 20V8l4-4 4 4 4-4 4 4v12" />
      </svg>
    ),
  },
];

const whyUs = [
  {
    label: "3D CBCT Planning",
    description: "Every implant and surgical case is planned with cone-beam CT imaging for sub-millimetre precision.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 8v1M12 15v1M8 12h1M15 12h1" />
      </svg>
    ),
  },
  {
    label: "CAD/CAM Same-Day Crowns",
    description: "In-house digital fabrication means faster treatment with no compromise on fit or aesthetics.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    label: "Magnification Loupes",
    description: "All procedures are performed under magnification for greater detail and clinical accuracy.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    label: "Painless Anaesthesia",
    description: "We use The Wand computer-controlled delivery for virtually painless injections every time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = activeCategory === "All"
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[hsl(40,20%,98%)]">
      <Header />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-0 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 pb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-5"
          >
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-serif font-light text-[hsl(220,15%,11%)] leading-[1.02]"
            style={{ fontSize: "clamp(3rem,7vw,6rem)" }}
          >
            Every treatment,
            <br />
            <span className="italic text-[hsl(162,28%,38%)]">considered.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 text-[15px] leading-[1.8] text-[hsl(220,8%,42%)] font-light max-w-xl"
          >
            Each treatment plan is tailored to your specific needs, goals, and comfort level.
            We take the time to explain every option so you can make informed decisions.
          </motion.p>
        </div>

        {/* Full-bleed image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <img
            src={toolsDetail}
            alt="Dental instruments"
            className="w-full h-[40vh] lg:h-[55vh] object-cover"
            loading="eager"
          />
        </motion.div>
      </section>

      {/* ── Why us strip ── */}
      <section className="bg-[hsl(220,15%,11%)] py-14">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w, i) => (
              <motion.div
                key={w.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex gap-4 items-start"
              >
                <div className="w-9 h-9 rounded-xl bg-[hsl(162,28%,38%)]/15 flex items-center justify-center text-[hsl(162,40%,55%)] shrink-0 mt-0.5">
                  {w.icon}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-white/90 mb-1">{w.label}</p>
                  <p className="text-[12.5px] font-light text-[hsl(220,8%,52%)] leading-[1.65]">{w.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service list ── */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        {/* Category filter */}
        <motion.div {...fade} className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setExpanded(null); }}
              className={`text-[12px] font-medium tracking-wide px-5 py-2.5 rounded-full border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[hsl(162,28%,38%)] text-white border-[hsl(162,28%,38%)] shadow-[0_4px_14px_hsl(162,28%,38%)/25%]"
                  : "bg-white text-[hsl(220,8%,45%)] border-[hsl(220,10%,88%)] hover:border-[hsl(162,28%,42%)]/40 hover:text-[hsl(220,15%,18%)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Cards */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((s, i) => {
              const isOpen = expanded === s.num;
              return (
                <motion.div
                  key={s.num}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  onClick={() => setExpanded(isOpen ? null : s.num)}
                  className={`group relative flex flex-col p-7 rounded-3xl border cursor-pointer transition-all duration-300 ${
                    isOpen
                      ? "bg-[hsl(220,15%,11%)] border-[hsl(220,15%,11%)] shadow-[0_8px_40px_hsl(220,15%,11%)/18%]"
                      : "bg-white border-[hsl(220,10%,90%)] hover:border-[hsl(162,28%,42%)]/35 hover:shadow-[0_4px_24px_hsl(220,15%,11%)/8%]"
                  }`}
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      isOpen
                        ? "bg-[hsl(162,28%,38%)]/20 text-[hsl(162,40%,60%)]"
                        : "bg-[hsl(162,18%,93%)] text-[hsl(162,28%,38%)] group-hover:bg-[hsl(162,28%,38%)]/12"
                    }`}>
                      {s.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-serif text-sm transition-colors ${isOpen ? "text-white/30" : "text-[hsl(220,10%,72%)]"}`}>
                        {s.num}
                      </span>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-white/10 rotate-45"
                          : "bg-[hsl(220,10%,92%)] group-hover:bg-[hsl(162,18%,90%)]"
                      }`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                          className={`w-3 h-3 transition-colors ${isOpen ? "text-white/70" : "text-[hsl(220,8%,52%)]"}`}>
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className={`font-serif text-[1.2rem] font-light leading-snug mb-3 transition-colors duration-300 ${
                    isOpen ? "text-white" : "text-[hsl(220,15%,11%)] group-hover:text-[hsl(162,28%,35%)]"
                  }`}>
                    {s.name}
                  </h2>

                  {/* Description — always visible */}
                  <p className={`text-[13.5px] leading-[1.75] font-light flex-1 transition-colors duration-300 ${
                    isOpen ? "text-[hsl(220,8%,62%)]" : "text-[hsl(220,8%,48%)]"
                  }`}>
                    {s.description}
                  </p>

                  {/* Tags — slide in when open */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 20 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="h-px bg-white/10 mb-4" />
                        <div className="flex flex-wrap gap-2">
                          {s.details.map((d) => (
                            <span
                              key={d}
                              className="text-[11px] tracking-wide text-[hsl(162,40%,60%)] bg-[hsl(162,28%,38%)]/12 border border-[hsl(162,28%,38%)]/20 px-3 py-1.5 rounded-full"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                        <Link
                          to="/contact"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 mt-5 text-[12.5px] font-medium text-[hsl(162,40%,55%)] hover:text-[hsl(162,40%,68%)] transition-colors"
                        >
                          Book this treatment
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── CTA strip ── */}
      <section className="relative overflow-hidden bg-[hsl(162,28%,38%)] py-20 lg:py-24">
        {/* Subtle texture rings */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-white/10" />
          <div className="absolute -top-16 -right-16 w-[300px] h-[300px] rounded-full border border-white/8" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full border border-white/8 translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/50 mb-3">Ready to begin?</p>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.2rem)] font-light text-white leading-tight">
              Book your first consultation.
            </h2>
            <p className="mt-3 text-[14px] font-light text-white/65 max-w-sm leading-relaxed">
              Tell us about your goals — we'll take it from there. New patients always welcome.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-[hsl(162,28%,32%)] text-[13px] font-medium tracking-wide px-8 py-4 rounded-full hover:bg-white/92 transition-all shadow-[0_4px_20px_hsl(162,28%,20%)/30%]"
            >
              Book an appointment
            </Link>
            <a
              href="tel:+919717685065"
              className="inline-flex items-center justify-center gap-2 border border-white/35 text-white text-[13px] font-medium tracking-wide px-7 py-4 rounded-full hover:bg-white/10 transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 8 8l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
