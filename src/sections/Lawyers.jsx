import Reveal from "../components/Reveal";
import { useLanguage } from "../hooks/useLanguage";
import { Link } from "react-router-dom";

export default function Lawyers() {
  const { t } = useLanguage();

  return (
    <section
      id="lawyers"
      className="scroll-mt-20 bg-ink py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal>
              <p className="mb-4 text-sm font-medium text-white/60">
                {t.lawyers.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl leading-tight text-white md:text-5xl">
                {t.lawyers.title}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-lg text-white/70">{t.lawyers.text}</p>
            <Link
              to="/admin"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-medium text-ink transition hover:bg-surface"
            >
              {t.lawyers.cta}
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {t.lawyers.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <div className="border-t border-white/20 pt-6">
                <span className="text-sm text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-2xl text-white">{item.title}</h3>
                <p className="mt-3 text-white/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
