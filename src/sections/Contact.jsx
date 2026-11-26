import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import { config } from "../config";
import { useLanguage } from "../hooks/useLanguage";

export default function Contact() {
  const { t } = useLanguage();

  const items = [
    {
      icon: MapPin,
      label: t.contact.address.label,
      lines: t.contact.address.lines,
    },
    {
      icon: Phone,
      label: t.contact.phoneLabel,
      lines: [t.phone],
      href: `tel:${config.contact.phoneHref}`,
      ltr: true,
    },
    {
      icon: Clock,
      label: t.contact.hours.label,
      lines: t.contact.hours.lines,
    },
    {
      icon: Mail,
      label: t.contact.emailLabel,
      lines: [config.contact.email],
      href: `mailto:${config.contact.email}`,
      ltr: true,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title={t.contact.title} text={t.contact.text} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            const Tag = item.href ? "a" : "p";

            return (
              <Reveal key={item.label} delay={index * 0.1} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-8">
                  <Icon size={28} strokeWidth={1.25} className="text-ink" />
                  <h3 className="mt-6 text-xl">{item.label}</h3>

                  <div className="mt-3 space-y-1 text-muted">
                    {item.lines.map((line) => (
                      <Tag
                        key={line}
                        href={item.href}
                        className="block transition hover:text-ink"
                      >
                        <span
                          dir={item.ltr ? "ltr" : undefined}
                          className="inline-block"
                        >
                          {line}
                        </span>
                      </Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}