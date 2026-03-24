import { motion } from "framer-motion";

const MapSection = () => {
  return (
    <section className="relative bg-[hsl(40,20%,98%)]">

      {/* Label strip above the map */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-3"
            >
              Find us
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-light text-[hsl(220,15%,11%)] leading-[1.1]"
            >
              888, Niti Khand I,<br className="hidden sm:block" /> Indirapuram, Ghaziabad
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="https://maps.google.com/?q=888,+Niti+Khand+I,+Indirapuram,+Ghaziabad,+Uttar+Pradesh+201014"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-[13px] text-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,28%)] transition-colors tracking-wide"
          >
            Open in Google Maps →
          </motion.a>
        </div>
      </div>

      {/* Map — full width, tall */}
      <div className="relative w-full h-[480px] lg:h-[560px] overflow-hidden">

        {/* Iframe */}
        <iframe
          title="Radiance Dental — 888 Niti Khand I Indirapuram"
          src="https://www.google.com/maps?q=888,+Niti+Khand+I,+Indirapuram,+Ghaziabad,+Uttar+Pradesh+201014&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "saturate(1.2) contrast(0.92) brightness(1.02)" }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Custom big pin overlay — centred over the map marker */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {/* Offset slightly upward because pin tip sits at the coordinate */}
          <div className="relative -translate-y-8">
            {/* Pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.55, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full bg-[hsl(162,28%,38%)] -m-3"
            />
            <motion.div
              animate={{ scale: [1, 1.28, 1], opacity: [0.25, 0, 0.25] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.55 }}
              className="absolute inset-0 rounded-full bg-[hsl(162,28%,38%)] -m-1"
            />

            {/* Pin body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: -20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, type: "spring", stiffness: 220, damping: 16 }}
              className="relative flex flex-col items-center"
            >
              {/* Circle head */}
              <div className="w-14 h-14 rounded-full bg-[hsl(162,28%,38%)] shadow-xl shadow-[hsl(162,28%,20%)]/40 flex items-center justify-center">
                {/* Tooth / cross icon */}
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C9.5 2 7 4 7 7c0 2.5.5 4.5 1 6.5S9 17 9 19c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2 0-2 .5-3.5 1-5.5S17 9.5 17 7c0-3-2.5-5-5-5z" />
                </svg>
              </div>
              {/* Pin tail */}
              <div
                className="w-0 h-0"
                style={{
                  borderLeft: "8px solid transparent",
                  borderRight: "8px solid transparent",
                  borderTop: "14px solid hsl(162,28%,38%)",
                  filter: "drop-shadow(0 4px 6px hsl(162 28% 20% / 0.3))",
                }}
              />
            </motion.div>

            {/* Label bubble */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-[hsl(220,15%,11%)] text-[12px] font-medium tracking-wide px-4 py-2 rounded-full shadow-lg shadow-black/10 border border-[hsl(220,10%,90%)]"
            >
              Radiance Dental
            </motion.div>
          </div>
        </div>

        {/* Subtle gradient frame edges so map bleeds into page nicely */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[hsl(40,20%,98%)] to-transparent" />
      </div>
    </section>
  );
};

export default MapSection;
