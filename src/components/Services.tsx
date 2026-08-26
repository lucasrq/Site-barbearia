import { motion } from "framer-motion";
import { Clock, Scissors } from "lucide-react";
import { services } from "../data/content";

export default function Services() {
  return (
    <section id="servicos" className="relative bg-ink-soft py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-4 flex items-center justify-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Serviços
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-display text-4xl text-cream sm:text-5xl">
            Feito sob medida para você
          </h2>
          <p className="mt-5 text-cream-dim">
            Cada serviço é conduzido com técnica apurada e produtos de alta
            performance, para um resultado à altura do seu estilo.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-panel p-8 transition-colors hover:border-gold/50"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                  <Scissors size={18} />
                </span>
                <span className="font-display text-3xl text-gold">
                  {service.price}
                </span>
              </div>

              <h3 className="mt-6 font-heading text-xl text-cream">
                {service.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                {service.description}
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-line pt-5 text-xs uppercase tracking-wide text-cream-dim">
                <Clock size={14} className="text-gold" />
                {service.duration}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
