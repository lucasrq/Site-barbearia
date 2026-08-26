import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { brand, contact } from "../data/content";

export default function Contact() {
  const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    brand.whatsappMessage
  )}`;

  return (
    <section id="contato" className="relative bg-ink-soft py-28 sm:py-36">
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
            Contato
            <span className="h-px w-10 bg-gold" />
          </p>
          <h2 className="font-display text-4xl text-cream sm:text-5xl">
            Vamos marcar seu horário?
          </h2>
          <p className="mt-5 text-cream-dim">
            Chame no WhatsApp e garanta seu horário com o melhor time de
            barbeiros da cidade.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-panel p-8 lg:col-span-2"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-gold/40 text-gold">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="font-heading text-sm uppercase tracking-wide text-cream">
                    Endereço
                  </p>
                  <p className="mt-1 text-sm text-cream-dim">
                    {contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="font-heading text-sm uppercase tracking-wide text-cream">
                    Telefone
                  </p>
                  <p className="mt-1 text-sm text-cream-dim">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="font-heading text-sm uppercase tracking-wide text-cream">
                    Horários
                  </p>
                  <ul className="mt-1 space-y-0.5 text-sm text-cream-dim">
                    {contact.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6">
                        <span>{h.day}</span>
                        <span className="text-cream">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-heading text-sm uppercase tracking-[0.12em] text-ink transition-transform hover:scale-[1.02]"
            >
              <MessageCircle size={18} />
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="overflow-hidden rounded-2xl border border-line lg:col-span-3"
          >
            <iframe
              title="Localização da Império Barber Club"
              src={contact.mapEmbedUrl}
              className="h-[380px] w-full grayscale invert-[92%] contrast-[90%] lg:h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
