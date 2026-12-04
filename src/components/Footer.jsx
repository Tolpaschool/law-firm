import { config } from "../config";
import { useLanguage } from "../hooks/useLanguage";

const links = [
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
    { key: "team", href: "#team" },
  { key: "library", href: "#library" },
  { key: "lawyers", href: "#lawyers" },
  { key: "contact", href: "#contact" },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const credit = config.modelCredit;

  return (
    <footer className="bg-ink py-16 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-heading text-2xl text-white">{t.siteName}</p>
            <p className="mt-4 max-w-sm text-white/70">{t.footer.about}</p>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium text-white/50">
              {t.footer.links}
            </p>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-white/80 transition hover:text-white"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium text-white/50">
              {t.footer.follow}
            </p>
            <ul className="space-y-3">
              {config.social.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 transition hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-8 text-sm text-white/50 md:flex-row md:justify-between">
          <p>
            © {year} {t.siteName}. {t.footer.rights}.
          </p>

          {credit.author && (
            <p>
              {t.footer.modelCredit}:{" "}
              <a
                href={credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition hover:text-white"
              >
                {credit.title}
              </a>{" "}
              {t.footer.by} {credit.author}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}