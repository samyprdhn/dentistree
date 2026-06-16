import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Sparkles,
  Smile,
  Users,
  CalendarCheck,
} from "lucide-react";

const SERVICES = [
  { id: "general", label: "General Dentistry", icon: Stethoscope },
  { id: "implants", label: "Dental Implants", icon: Sparkles },
  { id: "ortho", label: "Orthodontics", icon: Smile },
  { id: "family", label: "Family Care", icon: Users },
];

const TIMES = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM", "05:00 PM"];

function nextDays(count: number) {
  const out: { iso: string; day: string; date: string; weekday: string }[] = [];
  const d = new Date();
  for (let i = 0; i < count; i++) {
    const cur = new Date(d);
    cur.setDate(d.getDate() + i + 1);
    out.push({
      iso: cur.toISOString().slice(0, 10),
      weekday: cur.toLocaleDateString("en-US", { weekday: "short" }),
      day: cur.getDate().toString(),
      date: cur.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return out;
}

const steps = ["Service", "Date & Time", "Your details", "Done"];

export function Booking() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", note: "" });
  const days = nextDays(6);

  const canNext =
    (step === 0 && service) ||
    (step === 1 && date && time) ||
    (step === 2 && form.name && form.phone);

  return (
    <section id="book" className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green">
          Book online
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-blue-deep sm:text-5xl">
          Schedule your visit
        </h2>
        <p className="mt-4 text-muted-foreground">
          Reserve your appointment in a few simple steps. We'll confirm your slot shortly.
        </p>
      </div>

      <div className="mt-12 overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_30px_70px_-30px_oklch(0.52_0.13_240/0.4)]">
        {/* progress */}
        <div className="flex items-center gap-2 border-b border-border bg-secondary/40 px-5 py-4 sm:px-8">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  i < step
                    ? "bg-brand-green text-accent-foreground"
                    : i === step
                      ? "bg-brand-blue text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span
                className={`hidden text-xs font-semibold sm:block ${
                  i === step ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s}
              </span>
              {i < steps.length - 1 && (
                <div className="h-px flex-1 bg-border" />
              )}
            </div>
          ))}
        </div>

        <div className="min-h-[320px] p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setService(s.id)}
                      className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                        service === s.id
                          ? "border-brand-blue bg-brand-blue/5 ring-2 ring-brand-blue/30"
                          : "border-border hover:border-brand-blue/40 hover:bg-secondary/50"
                      }`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                        <s.icon className="h-5 w-5" />
                      </span>
                      <span className="font-semibold text-foreground">{s.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div>
                  <p className="mb-3 text-sm font-semibold text-foreground">Pick a date</p>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                    {days.map((d) => (
                      <button
                        key={d.iso}
                        onClick={() => setDate(d.iso)}
                        className={`flex flex-col items-center rounded-2xl border py-3 transition-all ${
                          date === d.iso
                            ? "border-brand-blue bg-brand-blue text-primary-foreground"
                            : "border-border hover:border-brand-blue/40"
                        }`}
                      >
                        <span className="text-xs font-medium opacity-80">{d.weekday}</span>
                        <span className="font-display text-lg font-bold">{d.day}</span>
                        <span className="text-xs opacity-80">{d.date}</span>
                      </button>
                    ))}
                  </div>

                  <p className="mb-3 mt-6 text-sm font-semibold text-foreground">
                    Pick a time
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className={`rounded-xl border py-3 text-sm font-semibold transition-all ${
                          time === t
                            ? "border-brand-green bg-brand-green/15 text-accent-foreground"
                            : "border-border hover:border-brand-green/50"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground">
                      Full name
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground">
                      Phone number
                    </label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-foreground">
                      Notes <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <textarea
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      rows={3}
                      placeholder="Anything we should know?"
                      className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/20 text-brand-green">
                    <CalendarCheck className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
                    Request received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    Thanks {form.name || "there"} — we'll call you at{" "}
                    <span className="font-semibold text-foreground">{form.phone}</span> to
                    confirm your{" "}
                    <span className="font-semibold text-foreground">
                      {SERVICES.find((s) => s.id === service)?.label}
                    </span>{" "}
                    appointment on {date} at {time}.
                  </p>
                  <button
                    onClick={() => {
                      setStep(0);
                      setService(null);
                      setDate(null);
                      setTime(null);
                      setForm({ name: "", phone: "", note: "" });
                    }}
                    className="mt-6 rounded-full border border-border px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
                  >
                    Book another
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {step < 3 && (
          <div className="flex items-center justify-between border-t border-border px-5 py-4 sm:px-8">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-0"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
            <button
              onClick={() => canNext && setStep((s) => s + 1)}
              disabled={!canNext}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-brand-blue-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              {step === 2 ? "Confirm booking" : "Continue"}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
