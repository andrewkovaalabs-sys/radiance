import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PHONE = "919717685065";
const WA_URL = `https://wa.me/${PHONE}?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Radiance%20Dental.`;

const WhatsAppWidget = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.18 }}
            className="bg-white text-[hsl(220,15%,11%)] text-[12.5px] font-light px-4 py-2 rounded-full shadow-lg border border-[hsl(220,10%,92%)] whitespace-nowrap"
          >
            Chat with us on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/30"
      >
        {/* WhatsApp SVG */}
        <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.002 2.667C8.638 2.667 2.667 8.638 2.667 16c0 2.347.635 4.588 1.795 6.528L2.667 29.333l7.02-1.772A13.27 13.27 0 0 0 16.002 29.333C23.365 29.333 29.333 23.362 29.333 16S23.365 2.667 16.002 2.667zm0 24.267a11.01 11.01 0 0 1-5.608-1.532l-.403-.24-4.166 1.051 1.088-3.972-.263-.418A10.98 10.98 0 0 1 5.004 16c0-6.074 4.924-11.001 11-11.001S27.001 9.926 27.001 16s-4.924 11.001-11 10.934zM22.6 19.028c-.325-.163-1.916-.944-2.213-1.051-.296-.109-.511-.163-.727.163-.217.325-.838 1.051-1.028 1.267-.189.217-.378.244-.703.081-.325-.163-1.373-.506-2.615-1.613-.968-.862-1.62-1.927-1.81-2.252-.189-.325-.02-.5.143-.663.147-.147.325-.378.488-.568.163-.189.217-.325.325-.541.109-.217.054-.406-.027-.568-.081-.163-.727-1.754-.996-2.403-.263-.63-.53-.543-.727-.553l-.62-.011c-.217 0-.568.081-.865.406s-1.136 1.11-1.136 2.706 1.163 3.138 1.325 3.355c.163.217 2.287 3.492 5.541 4.898.774.334 1.378.534 1.848.684.777.247 1.484.212 2.042.128.623-.093 1.916-.783 2.186-1.539.27-.756.27-1.402.189-1.539-.082-.135-.297-.217-.622-.38z"/>
        </svg>
      </motion.a>
    </div>
  );
};

export default WhatsAppWidget;
