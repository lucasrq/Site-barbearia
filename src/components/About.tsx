import { motion } from "framer-motion";
import { stats } from "../data/content";

export default function About() {
  return (
    <section id="sobre" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80"
              alt="Interior da Império Barber Club"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold/20" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden max-w-[220px] rounded-2xl border border-line bg-panel p-5 shadow-2xl sm:block sm:-right-8">
            <p className="font-display text-4xl text-gold">12+</p>
            <p className="mt-1 text-sm text-cream-dim">
              anos entregando cortes de excelência
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="mb-4 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Nossa história
          </p>
          <h2 className="font-display text-4xl leading-[1.05] text-cream sm:text-5xl">
            Mais que um corte,
            <br /> uma experiência
          </h2>
          <p className="mt-6 text-cream-dim leading-relaxed">
            Fundada por barbeiros apaixonados pelo ofício, a{" "}
            <span className="text-cream">Império Barber Club</span> une a
            técnica clássica da navalha com as tendências mais atuais do
            barbering moderno. Cada visita é pensada para ser um ritual de
            cuidado, estilo e bem-estar — do café servido na chegada ao
            acabamento impecável na saída.
          </p>
          <p className="mt-4 text-cream-dim leading-relaxed">
            Nossa equipe é formada por profissionais premiados, em constante
            atualização com os cursos mais renomados do país, prontos para
            entregar o corte que combina com a sua identidade.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-gold sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-cream-dim">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
