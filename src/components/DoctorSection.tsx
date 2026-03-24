import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import portrait from "@/assets/dr-madhureema-portrait.jpg";

const doctors = [
  {
    num: "01",
    name: "Dr. Madhureema Chopra",
    role: "Director & Owner",
    credentials: "BDS, MDS — Specialist Endodontist",
    bio: "Dr. Madhureema completed her BDS from Subharti Institute of Dental Sciences (2010) and specialised in Endodontics at I.T.S Dental College (2011). She began her career at Safdarjung Hospital and has since authored research papers at national and international levels. As a specialist endodontist, she is expert in diagnosing tooth pain and performing root canal treatment, using rotary endodontics and operating dental microscopes. She treats the most complex endodontic cases through both non-surgical and surgical approaches with bioactive materials like MTA and Biodentin.",
    tags: ["Root Canal Specialist", "Rotary Endodontics", "Dental Microscopy", "Bioactive Materials"],
    memberships: "Indian Association of Conservative Dentistry and Endodontics",
    hasPortrait: true,
    initials: "MC",
  },
  {
    num: "02",
    name: "Dr. Kanwal",
    role: "In-house Periodontist",
    credentials: "BDS, MDS — Specialist Periodontist",
    bio: "Dr. Kanwal completed her graduation and post-graduation from GDC, Amritsar. She brings sound clinical, technical, and academic knowledge to managing complete and partial gum rehabilitation using advanced treatment modalities. An able periodontist, she collaborates closely with general dentists and other health professionals to develop comprehensive solutions for dental and oral health concerns. Her documented, well-executed treatment plans involve high-tech lasers, bone grafts, and flap surgeries.",
    tags: ["Gum Rehabilitation", "Laser Therapy", "Bone Grafts", "Flap Surgery"],
    memberships: "GDC Amritsar Alumni",
    hasPortrait: false,
    initials: "K",
  },
  {
    num: "03",
    name: "Dr. Parag Gupta",
    role: "Consultant Orthodontist",
    credentials: "BDS, MDS — Orthodontics & Dentofacial Orthopedics",
    bio: "Dr. Parag Gupta is a caring and patient-focused orthodontist who has invested significantly in delivering advanced orthodontic treatment. Sensitive to patients' needs and backed by a vast clinical experience, his professional integrity, talent, and patience are recognised by both peers and patients. He is an active participant in conferences and CDE programmes organised by the Indian Dental Association (IDA) and the Indian Orthodontic Society (IOS).",
    tags: ["Clear Aligners", "Ceramic Braces", "Dentofacial Orthopedics", "Retainers"],
    memberships: "Indian Dental Association, Indian Orthodontic Society",
    hasPortrait: false,
    initials: "PG",
  },
  {
    num: "04",
    name: "Dr. Sanchit Goyal",
    role: "Oral & Maxillofacial Surgeon",
    credentials: "BDS, MDS — Oral and Maxillofacial Surgery",
    bio: "Dr. Sanchit is a distinguished Oral and Maxillofacial Surgeon who joined Radiance Dental with many years of specialised postgraduate education. He offers the full scope of oral surgical procedures — from surgical extractions and periradicular surgeries to dental implants with bone augmentation. He also performs comprehensive maxillofacial procedures including removal of benign tumours, secondary cleft lip and palate surgeries, facial trauma treatment, and orthognathic procedures. He holds a licence for general anaesthesia.",
    tags: ["Oral Surgery", "Dental Implants", "Maxillofacial Surgery", "General Anaesthesia"],
    memberships: "Association of Oral & Maxillofacial Surgeons of India",
    hasPortrait: false,
    initials: "SG",
  },
];

const DoctorSection = () => {
  const [active, setActive] = useState(0);
  const doc = doctors[active];

  const prev = () => setActive((active - 1 + doctors.length) % doctors.length);
  const next = () => setActive((active + 1) % doctors.length);

  return (
    <section id="doctor" className="bg-[hsl(40,20%,98%)] py-24 lg:py-32 overflow-hidden" style={{ scrollMarginTop: "72px" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-4"
            >
              Our team
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-[hsl(220,15%,11%)] leading-[1.05]"
            >
              Specialists you can
              <br />
              <span className="italic text-[hsl(162,28%,38%)]">trust.</span>
            </motion.h2>
          </div>

          {/* Doctor tabs */}
          <div className="flex gap-2 flex-wrap">
            {doctors.map((d, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`text-[11px] tracking-wide px-4 py-2 rounded-full border transition-all duration-200 ${
                  i === active
                    ? "bg-[hsl(162,28%,38%)] border-[hsl(162,28%,38%)] text-white"
                    : "border-[hsl(220,10%,82%)] text-[hsl(220,8%,52%)] hover:border-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,38%)]"
                }`}
              >
                {d.num}
              </button>
            ))}
          </div>
        </div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
            className="grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-16 items-start"
          >
            {/* Avatar / portrait column */}
            <div className="relative">
              {doc.hasPortrait ? (
                <img
                  src={portrait}
                  alt={doc.name}
                  className="w-full aspect-[3/4] object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <div className="w-full aspect-[3/4] bg-[hsl(162,18%,93%)] flex flex-col items-center justify-center gap-4">
                  <div className="w-24 h-24 rounded-full bg-[hsl(162,28%,38%)] flex items-center justify-center">
                    <span className="font-serif text-3xl text-white font-light">{doc.initials}</span>
                  </div>
                  <p className="text-[12px] uppercase tracking-[0.18em] text-[hsl(162,28%,42%)]">{doc.role}</p>
                </div>
              )}
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-7 h-7 border-t border-l border-[hsl(162,28%,38%)]/40 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-7 h-7 border-b border-r border-[hsl(162,28%,38%)]/40 pointer-events-none" />
            </div>

            {/* Bio column */}
            <div className="pt-1">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-3">{doc.role}</p>
              <h3 className="font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-light text-[hsl(220,15%,11%)] leading-[1.08] mb-2">
                {doc.name}
              </h3>
              <p className="text-[12px] text-[hsl(220,8%,52%)] mb-7 tracking-wide">{doc.credentials}</p>

              <p className="text-[14.5px] leading-[1.85] text-[hsl(220,8%,42%)] font-light mb-7">
                {doc.bio}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {doc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] tracking-wide text-[hsl(162,30%,42%)] bg-[hsl(162,28%,38%)]/8 px-3 py-1 rounded-full border border-[hsl(162,28%,38%)]/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Memberships */}
              <div className="border-t border-[hsl(220,10%,90%)] pt-5 flex gap-6">
                <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,52%)] w-28 flex-shrink-0 pt-0.5">
                  Memberships
                </span>
                <p className="text-[13px] text-[hsl(220,15%,25%)] font-light leading-[1.6]">{doc.memberships}</p>
              </div>

              {/* Nav + link */}
              <div className="mt-8 flex items-center gap-4">
                <button
                  onClick={prev}
                  aria-label="Previous doctor"
                  className="w-10 h-10 rounded-full border border-[hsl(220,10%,82%)] flex items-center justify-center text-[hsl(220,8%,52%)] hover:border-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,38%)] transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  aria-label="Next doctor"
                  className="w-10 h-10 rounded-full border border-[hsl(220,10%,82%)] flex items-center justify-center text-[hsl(220,8%,52%)] hover:border-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,38%)] transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
                <span className="text-[12px] text-[hsl(220,8%,60%)] ml-1">
                  {active + 1} / {doctors.length}
                </span>
                <Link
                  to="/about"
                  className="ml-auto text-[13px] text-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,28%)] transition-colors tracking-wide"
                >
                  Meet the full team →
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DoctorSection;
