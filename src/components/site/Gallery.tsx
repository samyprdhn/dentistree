import { motion } from "framer-motion";
import clinic1 from "@/assets/clinic1.jpeg";
import clinic2 from "@/assets/clinic2.jpeg";
import reception from "@/assets/gallery-reception.jpg";
import tools from "@/assets/gallery-tools.jpg";

const items = [
  { src: clinic1, alt: "Modern dental treatment room", span: "row-span-2" },
  { src: reception, alt: "Clinic reception interior" },
  { src: tools, alt: "Sterile dental equipment" },
  { src: clinic2, alt: "Dentist treating a patient", span: "sm:col-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green">
            Our space
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-blue-deep sm:text-5xl">
            A clinic built for comfort
          </h2>
          <p className="mt-4 text-muted-foreground">
            Step into our bright, spotless and state-of-the-art facility designed to make
            every visit relaxing.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((it, i) => (
            <motion.figure
              key={it.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl border border-border shadow-sm ${it.span ?? ""}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-brand-blue-deep/90 to-transparent p-4 text-sm font-semibold text-primary-foreground transition-transform duration-300 group-hover:translate-y-0">
                {it.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
