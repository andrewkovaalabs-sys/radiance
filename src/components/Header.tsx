import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Practice", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const isHome = location.pathname === "/";
  const light = !scrolled && isHome;

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          !light
            ? "bg-white border-b border-[hsl(220,10%,91%)] py-4"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex items-center justify-between">

          {/* Wordmark */}
          <Link to="/" className="flex flex-col leading-none group">
            <span className={`font-serif text-[1.2rem] font-light tracking-[0.06em] transition-colors duration-400 ${
              light ? "text-white" : "text-[hsl(220,15%,11%)]"
            }`}>
              Radiance
            </span>
            <span className={`text-[9px] uppercase tracking-[0.28em] transition-colors duration-400 ${
              light ? "text-white/50" : "text-[hsl(162,28%,42%)]"
            }`}>
              Dental Clinic
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-[13px] tracking-wide transition-colors duration-300 ${
                  location.pathname === link.href
                    ? "text-[hsl(162,28%,38%)]"
                    : light
                    ? "text-white/75 hover:text-white"
                    : "text-[hsl(220,8%,45%)] hover:text-[hsl(220,15%,11%)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`text-[12.5px] font-medium tracking-wide px-5 py-2 rounded-full transition-all duration-300 ${
                !light
                  ? "bg-[hsl(162,28%,38%)] text-white hover:bg-[hsl(162,28%,30%)]"
                  : "border border-white/50 text-white hover:bg-white/15"
              }`}
            >
              Book now
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-[5px] p-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{
                  rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                  y: menuOpen ? (i === 0 ? 9 : i === 2 ? -9 : 0) : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
                transition={{ duration: 0.22 }}
                className={`block w-5 h-px transition-colors duration-400 ${
                  light ? "bg-white" : "bg-[hsl(220,15%,11%)]"
                }`}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white flex flex-col justify-center items-center gap-8"
          >
            <div className="absolute top-6 left-6 flex flex-col leading-none">
              <span className="font-serif text-[1.1rem] font-light tracking-[0.06em] text-[hsl(220,15%,11%)]">Radiance</span>
              <span className="text-[8.5px] uppercase tracking-[0.28em] text-[hsl(162,28%,42%)]">Dental Clinic</span>
            </div>

            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
              >
                <Link
                  to={link.href}
                  className="font-serif text-4xl font-light text-[hsl(220,15%,11%)] hover:text-[hsl(162,28%,38%)] transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.35 }}
            >
              <Link
                to="/contact"
                className="mt-2 inline-block bg-[hsl(162,28%,38%)] text-white text-[12px] tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[hsl(162,28%,30%)] transition-colors"
              >
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
