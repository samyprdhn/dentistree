import { motion } from "framer-motion";
import { Stethoscope, Sparkles, Smile, Users, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "General Dentistry",
    desc: "Routine check-ups, cleanings, fillings and preventive care to keep your teeth healthy for life.",
  },
  {
    icon: Sparkles,
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacements with implant-supported crowns and bridges.",
  },
  {
    icon: Smile,
    title: "Orthodontics",
    desc: "Braces and clear aligners to straighten teeth and perfect your bite at any age.",
  },
  {
    icon: Users,
    title: "Family Care",
    desc: "Gentle, kid-friendly dentistry and tailored treatment for every member of your family.",
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green">
          What we do
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-blue-deep sm:text-5xl">
          Comprehensive dental care
        </h2>
        <p className="mt-4 text-muted-foreground">
          From your first cleaning to a complete smile makeover, our specialists deliver
          treatment with precision and warmth.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/30 hover:shadow-[0_24px_50px_-24px_oklch(0.52_0.13_240/0.5)]"
          >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-green/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-primary-foreground">
              <s.icon className="h-7 w-7" />
            </div>
            <h3 className="relative mt-5 font-display text-xl font-bold text-foreground">
              {s.title}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
              {s.desc}
            </p>
            <a
              href="#book"
              className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue opacity-0 transition-all group-hover:opacity-100"
            >
              Learn more <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
