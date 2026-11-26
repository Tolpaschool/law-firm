import Reveal from "../components/Reveal";
import { useLanguage } from "../hooks/useLanguage";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 bg-surface py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <img
            src="/images/2.jpg"
            alt={t.about.imageAlt}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 text-sm font-medium text-ink">
              {t.about.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-3xl leading-tight md:text-5xl">
              {t.about.title}
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 text-lg">{t.about.text}</p>
            <p className="mt-4 text-lg">{t.about.mission}</p>
          </Reveal>

          <Reveal delay={0.3}>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {t.about.values.map((value) => (
                <li
                  key={value}
                  className="border-t border-ink pt-4 font-medium text-ink"
                >
                  {value}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}