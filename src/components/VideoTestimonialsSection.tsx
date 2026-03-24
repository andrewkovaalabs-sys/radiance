import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videos = [
  { src: "/videos/testimonial-1.mp4", label: "Patient Story" },
  { src: "/videos/testimonial-2.mp4", label: "Patient Story" },
  { src: "/videos/testimonial-3.mp4", label: "Patient Story" },
  { src: "/videos/testimonial-4.mp4", label: "Patient Story" },
];

const PlayIcon = () => (
  <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
    <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="1.5" strokeOpacity="0.7" />
    <path d="M19 15.5l16 8.5-16 8.5V15.5z" fill="white" />
  </svg>
);

const VideoCard = ({ video, index, onClick }: { video: typeof videos[0]; index: number; onClick: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [thumbReady, setThumbReady] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group relative cursor-pointer rounded-2xl overflow-hidden bg-[hsl(220,12%,14%)] aspect-[9/16]"
      onClick={onClick}
    >
      {/* Thumbnail via hidden video */}
      <video
        ref={videoRef}
        src={video.src}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${thumbReady ? "opacity-100" : "opacity-0"}`}
        muted
        playsInline
        preload="metadata"
        onLoadedData={() => {
          if (videoRef.current) {
            videoRef.current.currentTime = 0.5;
          }
        }}
        onSeeked={() => setThumbReady(true)}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 transition-transform duration-300 group-hover:scale-110">
          <PlayIcon />
        </div>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">{video.label}</p>
      </div>
    </motion.div>
  );
};

const VideoTestimonialsSection = () => {
  const [active, setActive] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLVideoElement>(null);

  const close = () => {
    lightboxRef.current?.pause();
    setActive(null);
  };

  return (
    <section className="pb-24 px-6 lg:px-10 bg-[hsl(40,20%,98%)]">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-10"
        >
          <div className="w-8 h-px bg-[hsl(162,28%,38%)]/40" />
          <p className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,42%)]">Video testimonials</p>
        </motion.div>

        {/* Cards row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {videos.map((v, i) => (
            <VideoCard key={i} video={v} index={i} onClick={() => setActive(i)} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                key={active}
                ref={lightboxRef}
                src={videos[active].src}
                className="w-full rounded-2xl shadow-2xl max-h-[85vh] object-contain bg-black"
                controls
                autoPlay
                playsInline
              />
              <button
                onClick={close}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-[hsl(220,15%,11%)] flex items-center justify-center text-lg font-light hover:bg-[hsl(220,10%,92%)] transition-colors shadow-lg"
                aria-label="Close video"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoTestimonialsSection;
