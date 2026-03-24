import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categories = ["All", "Clinic", "Smile Transformations", "Outreach"];

const images = [
  {
    id: 1,
    src: "/gallery/gallery-01.jpeg",
    alt: "Treatment room with cherry blossom ceiling",
    category: "Clinic",
    label: "Treatment Suite",
  },
  {
    id: 2,
    src: "/gallery/gallery-02.jpeg",
    alt: "Bright treatment room with skylight ceiling",
    category: "Clinic",
    label: "Treatment Room",
  },
  {
    id: 3,
    src: "/gallery/gallery-03.jpeg",
    alt: "Premium patient washroom",
    category: "Clinic",
    label: "Patient Facilities",
  },
  {
    id: 4,
    src: "/gallery/gallery-06.jpeg",
    alt: "Patient before full mouth rehabilitation",
    category: "Smile Transformations",
    label: "Before · Full Mouth Rehab",
  },
  {
    id: 5,
    src: "/gallery/gallery-04.jpeg",
    alt: "Patient after full mouth rehabilitation with complete dentures",
    category: "Smile Transformations",
    label: "After · Complete Dentures",
  },
  {
    id: 6,
    src: "/gallery/gallery-05.jpeg",
    alt: "Happy patient smiling after treatment",
    category: "Smile Transformations",
    label: "Happy Patient",
  },
  {
    id: 7,
    src: "/gallery/gallery-08.jpeg",
    alt: "Patient before implant-supported restoration",
    category: "Smile Transformations",
    label: "Before · Implant Restoration",
  },
  {
    id: 8,
    src: "/gallery/gallery-07.jpeg",
    alt: "Patient after implant-supported restoration",
    category: "Smile Transformations",
    label: "After · Implant Restoration",
  },
  {
    id: 9,
    src: "/gallery/gallery-09.jpeg",
    alt: "Patient smiling confidently after dental treatment",
    category: "Smile Transformations",
    label: "Confident Smile",
  },
  {
    id: 15,
    src: "/gallery/gallery-15.png",
    alt: "Dr. Madhureema at free dental check-up camp with student",
    category: "Outreach",
    label: "School Dental Camp",
  },
  {
    id: 16,
    src: "/gallery/gallery-16.png",
    alt: "Dr. Madhureema consulting with school children at camp",
    category: "Outreach",
    label: "Free Check-up Camp",
  },
  {
    id: 17,
    src: "/gallery/gallery-17.png",
    alt: "Dental awareness session with school students",
    category: "Outreach",
    label: "Dental Awareness",
  },
  {
    id: 18,
    src: "/gallery/gallery-18.png",
    alt: "Child receiving a star sticker after dental check-up",
    category: "Outreach",
    label: "Happy Smiles",
  },
  {
    id: 19,
    src: "/gallery/gallery-19.png",
    alt: "Dr. Madhureema with team at Keep India Smiling camp",
    category: "Outreach",
    label: "Keep India Smiling",
  },
  {
    id: 20,
    src: "/gallery/gallery-20.png",
    alt: "Dr. Madhureema with student at outreach camp",
    category: "Outreach",
    label: "Community Care",
  },
  {
    id: 21,
    src: "/gallery/gallery-21.png",
    alt: "Consultation with school student at dental camp",
    category: "Outreach",
    label: "School Outreach",
  },
  {
    id: 22,
    src: "/gallery/gallery-22.png",
    alt: "Dr. Madhureema Chopra smiling with child at Radiance Dental camp",
    category: "Outreach",
    label: "Radiance Dental Camp",
  },
  {
    id: 23,
    src: "/gallery/gallery-23.png",
    alt: "Dr. Madhureema examining a student at free dental camp",
    category: "Outreach",
    label: "Dental Examination",
  },
];

const GalleryPage = () => {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof images)[0] | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <div className="bg-[hsl(40,20%,98%)] min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6 lg:px-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,42%)] mb-4">Our Gallery</p>
          <h1 className="font-serif text-[2.4rem] md:text-[3.2rem] font-light text-[hsl(220,15%,11%)] leading-[1.15] mb-5">
            A glimpse inside<br />Radiance Dental
          </h1>
          <p className="text-[15px] font-light text-[hsl(220,8%,45%)] max-w-xl leading-relaxed">
            Our thoughtfully designed spaces, state-of-the-art treatment rooms, and real smile transformations — a visual story of care.
          </p>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mt-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-[12.5px] px-5 py-2 rounded-full border transition-all duration-200 ${
                active === cat
                  ? "bg-[hsl(162,28%,38%)] text-white border-[hsl(162,28%,38%)]"
                  : "border-[hsl(220,10%,85%)] text-[hsl(220,8%,45%)] hover:border-[hsl(220,10%,65%)] hover:text-[hsl(220,15%,11%)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Masonry grid */}
      <section className="px-6 lg:px-10 pb-24 max-w-6xl mx-auto">
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid cursor-pointer group overflow-hidden rounded-xl"
                onClick={() => setLightbox(img)}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[hsl(220,15%,11%)]/0 group-hover:bg-[hsl(220,15%,11%)]/35 transition-all duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                    <span className="text-white text-[11.5px] font-light bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {img.label}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-2xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[80vh] rounded-2xl object-contain shadow-2xl"
              />
              <div className="absolute bottom-4 left-4 right-12 flex items-end gap-2">
                <span className="text-white text-[13px] font-light bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
                  {lightbox.label}
                </span>
                <span className="text-white text-[11px] uppercase tracking-[0.14em] bg-[hsl(162,28%,38%)]/80 backdrop-blur-sm px-3 py-2 rounded-full">
                  {lightbox.category}
                </span>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-[hsl(220,15%,11%)] flex items-center justify-center text-lg font-light hover:bg-[hsl(220,10%,92%)] transition-colors shadow-lg"
                aria-label="Close"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default GalleryPage;
