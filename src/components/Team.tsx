import { motion } from "framer-motion";
import { team } from "../data/content";
import InstagramIcon from "./icons/InstagramIcon";

export default function Team() {
  return (
    <section id="equipe" className="relative bg-ink-soft py-28 sm:py-36">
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
            Equipe
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-display text-4xl text-cream sm:text-5xl">
            Mestres do ofício
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <motion.a
              key={member.name}
              href={member.instagram}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative block overflow-hidden rounded-2xl"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-heading text-xl text-cream">{member.name}</p>
                <p className="mt-1 text-sm text-gold">{member.role}</p>
                <div className="mt-3 flex items-center gap-2 text-cream-dim opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon size={16} />
                  <span className="text-xs uppercase tracking-wide">Seguir</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
