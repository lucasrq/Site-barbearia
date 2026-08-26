import { Mail, Scissors } from "lucide-react";
import { brand, navLinks } from "../data/content";
import InstagramIcon from "./icons/InstagramIcon";

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 text-center sm:px-8">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-gold">
            <Scissors size={16} />
          </span>
          <span className="font-heading text-lg tracking-[0.15em] text-cream">
            {brand.name}
            <span className="ml-1 text-gold">.</span>
          </span>
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-heading text-xs uppercase tracking-[0.12em] text-cream-dim hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={brand.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream-dim transition-colors hover:border-gold hover:text-gold"
          >
            <InstagramIcon size={16} />
          </a>
          <a
            href={`mailto:${brand.email}`}
            aria-label="E-mail"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream-dim transition-colors hover:border-gold hover:text-gold"
          >
            <Mail size={16} />
          </a>
        </div>

        <div className="w-full border-t border-line pt-6 text-xs text-cream-dim/70">
          <p>
            © {new Date().getFullYear()} {brand.name} {brand.suffix}. Todos os
            direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
