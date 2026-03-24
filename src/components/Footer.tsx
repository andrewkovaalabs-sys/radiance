import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919876543210",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.553 4.1 1.522 5.823L.057 23.25a.75.75 0 0 0 .916.919l5.538-1.453A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.892 0-3.659-.53-5.163-1.449l-.369-.22-3.827 1.004 1.023-3.726-.24-.382A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="bg-[hsl(220,15%,10%)] border-t border-white/[0.06] relative overflow-hidden">

      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[hsl(162,28%,38%)] opacity-[0.04] rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">

        {/* Top accent line */}
        <div className="flex items-center gap-4 pt-14 pb-12">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-[hsl(162,28%,50%)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[hsl(162,28%,38%)]" />
            <div className="w-1 h-1 rounded-full bg-[hsl(162,28%,50%)]" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Brand statement */}
        <div className="text-center mb-14">
          <Link to="/" className="inline-flex flex-col items-center group">
            <span className="font-serif text-[2rem] font-light tracking-[0.1em] text-white/90 group-hover:text-white transition-colors duration-300">
              Radiance
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-[hsl(162,28%,50%)] mt-0.5">
              Dental Clinic
            </span>
          </Link>
          <p className="mt-4 text-[13px] font-light text-[hsl(220,8%,44%)] tracking-wide max-w-xs mx-auto leading-relaxed">
            A quiet, considered dental practice. Crafted for your confidence.
          </p>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-3 mt-7">
            {socialLinks.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-[hsl(220,8%,45%)] hover:text-[hsl(162,28%,60%)] hover:border-[hsl(162,28%,38%)]/40 hover:bg-[hsl(162,28%,38%)]/10 transition-all duration-300"
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.07] mb-12" />

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mb-14">

          {/* Practice */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[hsl(162,28%,45%)] mb-5 font-medium">Practice</p>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Gallery", href: "/gallery" },
                { label: "Journal", href: "/journal" },
                { label: "Book Appointment", href: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-[13px] font-light text-[hsl(220,8%,48%)] hover:text-white transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[hsl(162,28%,45%)] mb-5 font-medium">Services</p>
            <ul className="space-y-3">
              {[
                "Restorative Dentistry",
                "Dental Implants",
                "Aesthetic Treatments",
                "Orthodontics",
                "Preventive Care",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-[13px] font-light text-[hsl(220,8%,48%)] hover:text-white transition-colors duration-200"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[hsl(162,28%,45%)] mb-5 font-medium">Find Us</p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mt-0.5 shrink-0 text-[hsl(162,28%,40%)]">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="text-[13px] font-light text-[hsl(220,8%,48%)] leading-[1.65]">
                  888, Niti Khand I<br />
                  Indirapuram, Ghaziabad<br />
                  Uttar Pradesh 201014
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 text-[hsl(162,28%,40%)]">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 8 8l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+919876543210" className="text-[13px] font-light text-[hsl(220,8%,48%)] hover:text-white transition-colors duration-200">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 text-[hsl(162,28%,40%)]">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:care@radiancedental.in" className="text-[13px] font-light text-[hsl(220,8%,48%)] hover:text-white transition-colors duration-200">
                  care@radiancedental.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.07] py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[11.5px] text-[hsl(220,8%,32%)] tracking-wide">
            © 2026 Radiance Dental. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[11.5px] text-[hsl(220,8%,32%)] hover:text-[hsl(220,8%,52%)] transition-colors duration-200 tracking-wide">
              Privacy Policy
            </a>
            <a href="#" className="text-[11.5px] text-[hsl(220,8%,32%)] hover:text-[hsl(220,8%,52%)] transition-colors duration-200 tracking-wide">
              Terms of Use
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
