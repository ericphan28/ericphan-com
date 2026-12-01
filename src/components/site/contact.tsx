import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container, SectionHeading } from "./brand";
import { ContactForm } from "./contact-form";
import { COMPANY, type SiteContent } from "@/lib/site/content";
import type { Locale } from "@/lib/site/i18n";

export function Contact({ c, locale }: { c: SiteContent["contact"]; locale: Locale }) {
  const vi = locale === "vi";
  const rows = [
    { icon: Phone, label: c.channels.phone, value: COMPANY.phone, href: COMPANY.phoneHref },
    { icon: Mail, label: c.channels.email, value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: MapPin, label: c.channels.address, value: vi ? COMPANY.addressVi : COMPANY.addressEn },
    { icon: Clock, label: c.channels.hours, value: c.channels.hoursValue },
  ];

  return (
    <section id="contact" className="border-t border-border bg-soft py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading tag={c.tag} title={c.title} lead={c.lead} />
            <a
              href={COMPANY.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center gap-4 rounded-xl border border-accent/30 bg-card p-5 transition-colors hover:border-accent"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
                <MessageCircle className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm text-muted">{c.channels.zalo}</span>
                <span className="block text-xl font-bold tracking-tight text-ink">{COMPANY.phone}</span>
              </span>
            </a>
            <ul className="mt-6 space-y-4">
              {rows.map(({ icon: I, label, value, href }) => (
                <li key={label} className="flex items-start gap-3.5">
                  <I className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-muted">{label}</span>
                    {href ? (
                      <a href={href} className="font-medium text-ink hover:text-accent">{value}</a>
                    ) : (
                      <span className="font-medium text-ink">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm c={c.form} locale={locale} />
        </div>
      </Container>
    </section>
  );
}
