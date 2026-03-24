import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", id: "practice" },
  { label: "Services", id: "services" },
  { label: "Dr. Madhureema", id: "doctor" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Blog", id: "blog" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const SideNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop side nav */}
      <nav className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-5">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollTo(item.id)}
            className="font-body text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-[hsl(38,72%,62%)] transition-colors duration-300"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 left-6 z-50 flex flex-col gap-1.5"
        aria-label="Menu"
      >
        <span className={`block w-5 h-px bg-foreground transition-all duration-300 ${isOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
        <span className={`block w-5 h-px bg-foreground transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-px bg-foreground transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-6"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { setIsOpen(false); scrollTo(item.id); }}
                className="font-heading text-2xl font-light text-foreground"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { setIsOpen(false); scrollTo("contact"); }}
              className="mt-4 bg-primary text-primary-foreground font-body text-xs uppercase tracking-[0.15em] px-8 py-4"
            >
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SideNav;
