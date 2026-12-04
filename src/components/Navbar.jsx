import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../hooks/useLanguage";

const links = [
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
    { key: "team", href: "#team" },
  { key: "library", href: "#library" },
  { key: "lawyers", href: "#lawyers" },
  { key: "contact", href: "#contact" },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="font-heading text-2xl text-ink">
          {t.siteName}
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm text-muted transition hover:text-ink"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <a
            href="tel:+966500000000"
            className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition hover:bg-surface"
          >
            <Phone size={16} />
            <span dir="ltr">{t.phone}</span>
          </a>
          <a
            href="#booking"
            className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black"
          >
            {t.nav.booking}
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label={t.nav.menu}
          className="lg:hidden text-ink"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white px-6 pb-6 lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-line py-4 text-ink"
              >
                {t.nav[link.key]}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="#booking"
              onClick={closeMenu}
              className="rounded-full bg-ink py-3 text-center font-medium text-white"
            >
              {t.nav.booking}
            </a>
            <LanguageToggle />
          </div>
        </div>
      )}
    </header>
  );
}