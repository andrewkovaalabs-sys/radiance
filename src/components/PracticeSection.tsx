import { motion } from "framer-motion";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7 },
};

const pillars = [
  {
    title: "Unhurried consultations",
    body: "Every first visit begins with 45 minutes of listening. We plan together — never rushed, never transactional.",
  },
  {
    title: "Advanced technology",
    body: "Digital X-rays, intraoral scanning, and 3D treatment planning for precision with minimal discomfort.",
  },
  {
    title: "Sterilisation standards",
    body: "Class B autoclave, single-use disposables, and NABH-aligned protocols. Your safety is non-negotiable.",
  },
];

const PracticeSection = () => {
  return (
    <section id="practice" style={{ scrollMarginTop: "72px" }} className="bg-[hsl(40,20%,98%)]">

      {/* Full-bleed image break */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <img
          src={receptionImage}
          alt="Radiance Dental reception"
          className="w-full h-[45vh] lg:h-[60vh] object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Text content */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-start mb-20 lg:mb-28">
          {/* Left — heading */}
          <div>
            <motion.p {...fade} className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-5">
              The practice
            </motion.p>
            <motion.h2
              {...fade}
              className="font-serif text-[clamp(2.2rem,5vw,3.8rem)] font-light text-[hsl(220,15%,11%)] leading-[1.08]"
            >
              Built on
              <br />
              quiet precision.
            </motion.h2>
          </div>

          {/* Right — copy */}
          <motion.div {...fade} className="space-y-5 pt-1">
            <p className="text-[15px] leading-[1.8] text-[hsl(220,8%,42%)] font-light">
              At Radiance, exceptional care begins with an exceptional environment.
              Our clinic is designed around a single principle: when the space is
              calm, the hands are steady, and the attention is undivided,
              extraordinary results follow naturally.
            </p>
            <p className="text-[15px] leading-[1.8] text-[hsl(220,8%,42%)] font-light">
              Every detail — from the natural light filling our treatment rooms
              to the carefully chosen materials throughout — serves a purpose.
              Healing begins before any instrument is picked up.
            </p>
          </motion.div>
        </div>

        {/* Three pillars */}
        <div className="grid md:grid-cols-3 gap-px bg-[hsl(220,10%,90%)]">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              {...fade}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[hsl(40,20%,98%)] p-8 lg:p-10"
            >
              <div className="w-8 h-px bg-[hsl(162,28%,38%)] mb-6" />
              <h3 className="font-serif text-xl font-light text-[hsl(220,15%,11%)] mb-4">
                {p.title}
              </h3>
              <p className="text-[14px] leading-[1.75] text-[hsl(220,8%,48%)] font-light">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Second image break */}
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
    </section>
  );
};

export default PracticeSection;
