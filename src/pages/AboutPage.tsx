import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import portrait from "@/assets/dr-madhureema-portrait.jpg";
import receptionImage from "@/assets/clinic-reception.jpg";
import clinicDetail from "@/assets/clinic-detail.jpg";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7 },
};

const values = [
  {
    title: "Unhurried care",
    body: "We never rush. Every consultation begins with listening, and every treatment plan is built with intention — never under time pressure.",
  },
  {
    title: "Transparency",
    body: "You'll always understand your diagnosis, your options, and the reasoning behind every recommendation before any treatment begins.",
  },
  {
    title: "Precision craft",
    body: "Dentistry at its best is a craft. We use advanced technology not to cut corners but to do the right thing with greater accuracy.",
  },
  {
    title: "Long-term thinking",
    body: "We design treatments for longevity, not for short-term results. Your oral health twenty years from now shapes every decision we make today.",
  },
];

const teamDoctors = [
  {
    num: "01",
    name: "Dr. Madhureema Chopra",
    role: "Director & Owner",
    credentials: "BDS, MDS — Specialist Endodontist",
    bio: "Dr. Madhureema completed her BDS from Subharti Institute of Dental Sciences (2010) and specialised in Endodontics at I.T.S Dental College (2011). She began her career at Safdarjung Hospital and has since authored research papers at national and international levels. She is an expert in diagnosing tooth pain and performing root canal treatment using rotary endodontics and dental microscopes, treating complex cases through both non-surgical and surgical approaches with bioactive materials like MTA and Biodentin.",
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
    bio: "Dr. Kanwal completed her graduation and post-graduation from GDC, Amritsar. She brings sound clinical, technical, and academic knowledge to managing complete and partial gum rehabilitation. Her documented treatment plans involve high-tech lasers, bone grafts, and flap surgeries, and she collaborates closely with the team to develop comprehensive oral health solutions.",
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
    bio: "Dr. Parag Gupta is a caring, patient-focused orthodontist with vast clinical experience and a significant investment in advanced orthodontic treatment. His professional integrity, talent, and patience are recognised by both peers and patients. He is an active participant in conferences organised by the Indian Dental Association (IDA) and the Indian Orthodontic Society (IOS).",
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
    bio: "Dr. Sanchit is a distinguished Oral and Maxillofacial Surgeon with many years of specialised postgraduate education. He offers the full scope of oral surgical procedures — from surgical extractions and periradicular surgeries to dental implants with bone augmentation. He also performs comprehensive maxillofacial procedures, including removal of benign tumours, facial trauma treatment, and orthognathic procedures. He holds a licence for general anaesthesia.",
    tags: ["Oral Surgery", "Dental Implants", "Maxillofacial Surgery", "General Anaesthesia"],
    memberships: "Association of Oral & Maxillofacial Surgeons of India",
    hasPortrait: false,
    initials: "SG",
  },
];

const AboutPage = () => {
  const [activeDoc, setActiveDoc] = useState(0);
  const doc = teamDoctors[activeDoc];

  return (
    <div className="bg-[hsl(40,20%,98%)]">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-0">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 pb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-5"
          >
            About the practice
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-serif font-light text-[hsl(220,15%,11%)] leading-[1.02]"
            style={{ fontSize: "clamp(3rem,7vw,6rem)" }}
          >
            Built on
            <br />
            <span className="italic text-[hsl(162,28%,38%)]">quiet precision.</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <img
            src={receptionImage}
            alt="Radiance Dental reception"
            className="w-full h-[45vh] lg:h-[60vh] object-cover"
            loading="eager"
          />
        </motion.div>
      </section>

      {/* Practice philosophy */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 mb-20">
          <motion.div {...fade}>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light text-[hsl(220,15%,11%)] leading-[1.1] mb-6">
              The philosophy
            </h2>
            <p className="text-[15px] leading-[1.85] text-[hsl(220,8%,42%)] font-light mb-5">
              At Radiance, we believe that exceptional dental care begins with an exceptional
              environment. Our clinic is designed around a single principle: when the space is
              calm, the hands are steady, and the attention is undivided, extraordinary results
              follow naturally.
            </p>
            <p className="text-[15px] leading-[1.85] text-[hsl(220,8%,42%)] font-light">
              We are not a high-volume clinic. We see fewer patients each day than most practices,
              by design. This lets us give every patient the time and attention they deserve — and
              the quality of care that reflects our standards, not a schedule.
            </p>
          </motion.div>

          <motion.div {...fade} className="space-y-px bg-[hsl(220,10%,90%)]">
            {[
              { n: "12+", l: "Years in practice" },
              { n: "8,000+", l: "Patients treated" },
              { n: "45 min", l: "First consultation length" },
              { n: "4.9 / 5", l: "Patient satisfaction" },
            ].map((stat) => (
              <div key={stat.l} className="bg-[hsl(40,20%,98%)] px-8 py-7 flex items-center justify-between">
                <p className="font-serif text-3xl font-light text-[hsl(162,28%,38%)]">{stat.n}</p>
                <p className="text-[12px] uppercase tracking-[0.15em] text-[hsl(220,8%,52%)]">{stat.l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <div>
          <motion.h2 {...fade} className="font-serif text-[clamp(2rem,4vw,3rem)] font-light text-[hsl(220,15%,11%)] leading-[1.1] mb-12">
            What we stand for
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-px bg-[hsl(220,10%,90%)]">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fade}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-[hsl(40,20%,98%)] p-8 lg:p-10"
              >
                <div className="w-7 h-px bg-[hsl(162,28%,38%)] mb-6" />
                <h3 className="font-serif text-xl font-light text-[hsl(220,15%,11%)] mb-3">{v.title}</h3>
                <p className="text-[14px] leading-[1.75] text-[hsl(220,8%,48%)] font-light">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="bg-[hsl(220,15%,11%)] py-20 lg:py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">

          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <motion.p {...fade} className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,40%,55%)] mb-4">
                Our team
              </motion.p>
              <motion.h2 {...fade} className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-light text-white leading-[1.06]">
                The specialists
              </motion.h2>
            </div>
            {/* Doctor tabs */}
            <div className="flex gap-2 flex-wrap">
              {teamDoctors.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setActiveDoc(i)}
                  className={`text-[11px] tracking-wide px-4 py-2 rounded-full border transition-all duration-200 ${
                    i === activeDoc
                      ? "bg-[hsl(162,40%,55%)] border-[hsl(162,40%,55%)] text-[hsl(220,15%,11%)]"
                      : "border-white/20 text-white/40 hover:border-[hsl(162,40%,55%)] hover:text-[hsl(162,40%,65%)]"
                  }`}
                >
                  {d.num}
                </button>
              ))}
            </div>
          </div>

          {/* Carousel card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDoc}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 items-start"
            >
              {/* Avatar / portrait */}
              <div className="relative">
                {doc.hasPortrait ? (
                  <img
                    src={portrait}
                    alt={doc.name}
                    className="w-full aspect-[3/4] object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full aspect-[3/4] bg-white/5 border border-white/8 flex flex-col items-center justify-center gap-4">
                    <div className="w-24 h-24 rounded-full bg-[hsl(162,40%,30%)] flex items-center justify-center">
                      <span className="font-serif text-3xl text-white font-light">{doc.initials}</span>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[hsl(162,40%,55%)]">{doc.role}</p>
                  </div>
                )}
                <div className="absolute top-4 left-4 w-7 h-7 border-t border-l border-[hsl(162,40%,55%)]/30 pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-7 h-7 border-b border-r border-[hsl(162,40%,55%)]/30 pointer-events-none" />
              </div>

              {/* Bio */}
              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,40%,55%)] mb-3">{doc.role}</p>
                <h3 className="font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-light text-white leading-[1.08] mb-2">
                  {doc.name}
                </h3>
                <p className="text-[12px] text-white/35 mb-7 tracking-wide">{doc.credentials}</p>

                <p className="text-[14.5px] leading-[1.85] text-[hsl(220,8%,55%)] font-light mb-7">
                  {doc.bio}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {doc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] tracking-wide text-[hsl(162,40%,55%)] bg-[hsl(162,40%,55%)]/8 px-3 py-1 rounded-full border border-[hsl(162,40%,55%)]/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Memberships */}
                <div className="border-t border-white/8 pt-5 flex gap-6">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-white/30 w-28 flex-shrink-0 pt-0.5">
                    Memberships
                  </span>
                  <p className="text-[13px] text-white/55 font-light leading-[1.6]">{doc.memberships}</p>
                </div>

                {/* Nav */}
                <div className="mt-8 flex items-center gap-4">
                  <button
                    onClick={() => setActiveDoc((activeDoc - 1 + teamDoctors.length) % teamDoctors.length)}
                    aria-label="Previous doctor"
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:border-[hsl(162,40%,55%)] hover:text-[hsl(162,40%,55%)] transition-colors duration-200"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setActiveDoc((activeDoc + 1) % teamDoctors.length)}
                    aria-label="Next doctor"
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:border-[hsl(162,40%,55%)] hover:text-[hsl(162,40%,55%)] transition-colors duration-200"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                  <span className="text-[12px] text-white/30 ml-1">
                    {activeDoc + 1} / {teamDoctors.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Clinic image */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <img
          src={clinicDetail}
          alt="Clinic detail"
          className="w-full h-[35vh] lg:h-[45vh] object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* CTA */}
      <section className="bg-[hsl(40,20%,98%)] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            {...fade}
            className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-light text-[hsl(220,15%,11%)] mb-6"
          >
            Come and see for yourself.
          </motion.h2>
          <motion.p {...fade} className="text-[15px] text-[hsl(220,8%,45%)] font-light mb-8 max-w-lg mx-auto">
            Schedule your first consultation — a 45-minute visit with no pressure and no commitment.
          </motion.p>
          <motion.div {...fade}>
            <Link
              to="/contact"
              className="inline-flex items-center bg-[hsl(162,28%,38%)] text-white text-[13px] font-medium tracking-wide px-8 py-4 rounded-full hover:bg-[hsl(162,28%,32%)] transition-colors"
            >
              Book a consultation
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
