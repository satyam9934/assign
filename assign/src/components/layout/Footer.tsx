import Link from "next/link";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { company, navLinks, services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-ink-900/60">
      <div className="section-wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-teal-500 text-sm font-bold text-ink-950">
              A
            </span>
            <span className="font-display text-lg font-semibold text-white">
              {company.name}
              <span className="text-gold-400"> PMS</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            {company.tagline} Part of {company.parentGroup}, serving PAN
            India since {company.founded}.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Navigate</p>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-gold-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-4 space-y-3">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link
                  href="/services"
                  className="text-sm text-slate-400 transition-colors hover:text-gold-400"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Reach us</p>
          <div className="mt-4 space-y-3 text-sm text-slate-400">
            <a
              href={`tel:${company.phone}`}
              className="flex items-center gap-2 transition-colors hover:text-gold-400"
            >
              <Phone size={15} className="text-gold-400" />+91{" "}
              {company.phone}
            </a>
            <p className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold-400" />
              {company.hq}
            </p>
          </div>
          <Link
            href="/contact"
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-400"
          >
            Start a conversation
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>

      <div className="section-wrap flex flex-col gap-3 border-t border-white/5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {company.fullName}. All rights
          reserved.
        </p>
        <p>Designed &amp; built as an original concept redesign.</p>
      </div>
    </footer>
  );
}
