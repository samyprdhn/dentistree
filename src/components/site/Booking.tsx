import { motion } from "framer-motion";
import { CalendarCheck, ArrowRight, Clock, ShieldCheck } from "lucide-react";

export function Booking() {
  return (
    <section
      id="book"
      className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green">
          Book online
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-blue-deep sm:text-5xl">
          Schedule your visit
        </h2>
        <p className="mt-4 text-muted-foreground">
          Book your appointment online — pick a time that works for you and
          we'll take care of the rest.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mt-12 overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_30px_70px_-30px_oklch(0.52_0.13_240/0.4)]"
      >
        <div className="flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue/10">
            <CalendarCheck className="h-10 w-10 text-brand-blue" />
          </div>

          <h3 className="mt-6 font-display text-2xl font-bold text-foreground sm:text-3xl">
            Ready for a healthier smile?
          </h3>
          <p className="mt-3 max-w-md text-muted-foreground">
            Choose a convenient date and time through our online scheduling
            system. Quick, easy, and confirmed instantly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-xs font-semibold text-foreground/80">
              <Clock className="h-4 w-4 text-brand-blue" />
              Takes 30 seconds
            </div>
            <div className="flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-xs font-semibold text-foreground/80">
              <ShieldCheck className="h-4 w-4 text-brand-blue" />
              Instant confirmation
            </div>
          </div>

          <a
            href="https://cal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-brand-blue px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_14px_34px_-12px_oklch(0.52_0.13_240/0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-blue-deep"
          >
            Book an Appointment
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>

          <p className="mt-6 text-xs text-muted-foreground">
            Powered by{" "}
            <a
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground/70 underline decoration-dotted underline-offset-2 hover:text-brand-blue"
            >
              Cal.com
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
