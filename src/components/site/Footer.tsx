import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logo from "@/assets/logo.jpeg";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-brand-blue-deep text-primary-foreground"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Dentistree Nepal logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-xl bg-white object-contain p-1"
              />
              <div>
                <p className="font-display text-xl font-extrabold">Dentistree</p>
                <p className="text-xs tracking-[0.2em] text-primary-foreground/70">NEPAL</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
              Premier family dental care in Jawalakhel, Lalitpur — where modern dentistry
              meets a gentle, personal touch.
            </p>
            <a
              href="#book"
              className="mt-6 inline-flex rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Book Appointment
            </a>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                <span>
                  House Number 9, Uttar Bagaincha, Shantikuna, Jawalakhel, Lalitpur, Nepal,
                  44700
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-green" />
                <a href="tel:015424127" className="hover:underline">
                  01-5424127
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand-green" />
                <a href="mailto:dentistreedc@gmail.com" className="hover:underline">
                  dentistreedc@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Opening hours</h3>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/85">
              <li className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-green" /> Sun – Fri
                </span>
                <span className="font-semibold">9:00 AM – 6:00 PM</span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-green" /> Saturday
                </span>
                <span className="font-semibold">Emergency only</span>
              </li>
            </ul>
            <nav className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <a href="#home" className="text-primary-foreground/80 hover:text-white">Home</a>
              <a href="#services" className="text-primary-foreground/80 hover:text-white">Services</a>
              <a href="#gallery" className="text-primary-foreground/80 hover:text-white">Gallery</a>
            </nav>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Dentistree Nepal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
