import { motion } from "framer-motion";
import { MapPin, Clock, Star, ArrowRight, ShieldCheck } from "lucide-react";
import heroFamily from "@/assets/hero-family.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold text-accent-foreground">
            <Star className="h-3.5 w-3.5 fill-current" />
            Trusted family dental care in Jawalakhel
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-blue-deep sm:text-6xl">
            Healthy smiles,{" "}
            <span className="text-gradient">rooted</span> in care.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            At Dentistree Nepal, we blend modern dentistry with a warm, family-first
            approach — giving every member of your family a reason to smile brighter.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_14px_34px_-12px_oklch(0.52_0.13_240/0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-blue-deep"
            >
              Book Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-brand-blue hover:text-brand-blue"
            >
              Our Services
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {[
              { icon: MapPin, text: "Located in Jawalakhel" },
              { icon: Clock, text: "Open Now · 9 AM – 6 PM" },
              { icon: ShieldCheck, text: "Sterile & Safe" },
            ].map((b) => (
              <div
                key={b.text}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-xs font-semibold text-foreground/80 backdrop-blur"
              >
                <b.icon className="h-4 w-4 text-brand-blue" />
                {b.text}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_30px_80px_-30px_oklch(0.52_0.13_240/0.5)]">
            <img
              src={heroFamily}
              alt="Happy family with healthy smiles"
              width={1100}
              height={1200}
              className="aspect-[4/4.3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-border bg-background/90 px-5 py-4 shadow-xl backdrop-blur">
            <p className="font-display text-2xl font-extrabold text-brand-blue-deep">5,000+</p>
            <p className="text-xs font-medium text-muted-foreground">Smiles cared for</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
