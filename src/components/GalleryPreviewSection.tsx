import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const previewImages = [
  { src: "/gallery/gallery-01.jpeg", alt: "Treatment suite", wide: true },
  { src: "/gallery/gallery-05.jpeg", alt: "Happy patient after treatment", wide: false },
  { src: "/gallery/gallery-03.jpeg", alt: "Patient facilities", wide: false },
  { src: "/gallery/gallery-02.jpeg", alt: "Treatment room", wide: false },
  { src: "/gallery/gallery-09.jpeg", alt: "Confident smile after restoration", wide: false },
  { src: "/gallery/gallery-04.jpeg", alt: "Smile transformation result", wide: true },
];

const GalleryPreviewSection = () => {
  return (
    <section className="py-24 px-6 lg:px-10 bg-[hsl(220,12%,97%)]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,42%)] mb-3">Gallery</p>
            <h2 className="font-serif text-[2rem] md:text-[2.6rem] font-light text-[hsl(220,15%,11%)] leading-[1.2]">
              Inside Radiance Dental
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-[13px] text-[hsl(162,28%,38%)] border border-[hsl(162,28%,38%)]/40 hover:border-[hsl(162,28%,38%)] px-6 py-2.5 rounded-full transition-all duration-200 hover:bg-[hsl(162,28%,38%)]/5 self-start sm:self-auto whitespace-nowrap"
          >
            View full gallery
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-70">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {previewImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group overflow-hidden rounded-xl aspect-square"
            >
              <Link to="/gallery">
                <div className="relative w-full h-full overflow-hidden rounded-xl">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[hsl(220,15%,11%)]/0 group-hover:bg-[hsl(220,15%,11%)]/20 transition-all duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreviewSection;
