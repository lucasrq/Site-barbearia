import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { brand } from "../data/content";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1920&q=80"
          alt="Barbeiro trabalhando em barbearia premium"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/70 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
        <div className="bg-noise absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-gold"
        >
          <span className="h-px w-10 bg-gold" />
          Barbearia de alto padrão
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-display text-[15vw] leading-[0.85] text-cream sm:text-[9vw] lg:text-[6.4vw]"
        >
          {brand.name}{" "}
          <span className="text-outline">{brand.suffix}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-xl text-lg text-cream-dim sm:text-xl"
        >
          {brand.tagline} Uma experiência completa de barbearia clássica com o
          padrão de acabamento que você merece.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-heading text-sm uppercase tracking-[0.12em] text-ink transition-transform hover:scale-[1.03]"
          >
            Agendar horário
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#servicos"
            className="font-heading text-sm uppercase tracking-[0.12em] text-cream underline decoration-gold/60 decoration-2 underline-offset-8 hover:text-gold"
          >
            Ver serviços
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        aria-label="Rolar para baixo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
