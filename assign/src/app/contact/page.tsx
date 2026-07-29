import type { Metadata } from "next";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/sections/ContactForm";
import GradientBlob from "@/components/ui/GradientBlob";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | Amaze PMS",
  description:
    "Talk to Amaze Property Management Solutions about housekeeping, MEP, security and facility services PAN India.",
};

const infoItems = [
  {
    icon: Phone,
    label: "Call us",
    value: `+91 ${company.phone}`,
    href: `tel:${company.phone}`,
  },
  {
    icon: Mail,
    label: "Email us",
    value: "info@amazepms.com",
    href: "mailto:info@amazepms.com",
  },
  {
    icon: MapPin,
    label: "Head office",
    value: company.hq,
  },
  {
    icon: Clock,
    label: "Working hours",
    value: "Mon – Sat, 9:00 AM – 7:00 PM IST",
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pb-24 pt-40 sm:pt-48">
      <GradientBlob className="right-[-10%] top-24 h-80 w-80" variant="gold" />
      <div className="section-wrap relative">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's talk about your property."
          description="Share a few details and our team will map out an in-house service plan for your site."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="glass-panel space-y-5 p-6">
              {infoItems.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium text-white transition-colors hover:text-gold-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-panel relative flex aspect-[4/3] items-center justify-center overflow-hidden p-6">
              <div
                aria-hidden
                className="absolute inset-0 opacity-40 noise-overlay"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,182,84,0.15),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(45,212,191,0.15),transparent_60%)]"
              />
              <div className="relative flex flex-col items-center gap-2 text-center">
                <MapPin size={28} className="text-gold-400" />
                <p className="font-display text-sm font-semibold text-white">
                  Cyberabad, Telangana
                </p>
                <p className="text-xs text-slate-400">
                  Serving properties PAN India
                </p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
