
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Education",
    "Contact",
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0b0714]/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-3xl font-bold tracking-wider text-purple-400"
        >
          DN<span className="text-white">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-gray-300 transition duration-300 hover:text-purple-400"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Availability Badge */}
        <span className="hidden rounded-full border border-purple-400/40 px-4 py-2 text-xs text-purple-300 lg:inline-block">
          AVAILABLE FOR OPPORTUNITIES
        </span>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg border border-purple-400/30 p-2 text-purple-300 transition hover:bg-purple-500/20 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-purple-500/20 bg-[#10091d] md:hidden"
          >
            <div className="flex flex-col px-6 py-5">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-white/5 py-4 text-sm text-gray-300 transition hover:pl-2 hover:text-purple-400"
                >
                  {link}
                </a>
              ))}

              <p className="mt-5 text-center text-xs tracking-wider text-purple-300">
                AVAILABLE FOR OPPORTUNITIES
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
