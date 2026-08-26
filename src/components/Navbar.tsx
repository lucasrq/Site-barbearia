import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Scissors, X } from "lucide-react";
import { brand, navLinks } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-line shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-gold transition-transform group-hover:rotate-45">
            <Scissors size={16} />
          </span>
          <span className="font-heading text-lg tracking-[0.15em] text-cream">
            {brand.name}
            <span className="ml-1 text-gold">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-heading text-[13px] uppercase tracking-[0.12em] text-cream-dim transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden rounded-full border border-gold px-6 py-2.5 font-heading text-[13px] uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold hover:text-ink lg:inline-block"
        >
          Agendar
        </a>

        <button
          aria-label="Abrir menu"
          onClick={() => setOpen(true)}
          className="text-cream lg:hidden"
        >
          <Menu size={26} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/98 backdrop-blur-lg lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-heading text-lg tracking-[0.15em] text-cream">
                {brand.name}
                <span className="ml-1 text-gold">.</span>
              </span>
              <button
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className="text-cream"
              >
                <X size={26} />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
              className="mt-10 flex flex-col items-center gap-8"
            >
              {navLinks.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-2xl uppercase tracking-[0.12em] text-cream hover:text-gold"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.a
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                href="#contato"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full border border-gold px-8 py-3 font-heading text-sm uppercase tracking-[0.12em] text-gold"
              >
                Agendar
              </motion.a>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
