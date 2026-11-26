import { lazy, Suspense, useCallback, useState } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { useCanRender3D } from "../hooks/useCanRender3D";

const LawScene = lazy(() => import("../components/scene/LawScene"));

export default function Hero() {
  const { t } = useLanguage();
  const can3D = useCanRender3D();
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <section
      id="top"
      className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24"
    >
      <div>
        <h1 className="text-4xl leading-tight md:text-6xl">{t.hero.title}</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">{t.hero.subtitle}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#booking"
            className="rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black"
          >
            {t.hero.bookBtn}
          </a>
          <a
            href="#library"
            className="rounded-full border border-ink px-8 py-3.5 font-medium text-ink transition hover:bg-surface"
          >
            {t.hero.libraryBtn}
          </a>
        </div>
      </div>

      <div
        role="img"
        aria-label={t.hero.sceneAlt}
        className="relative h-[420px] overflow-hidden rounded-3xl bg-ink md:h-[560px]"
      >
        {can3D ? (
          <div
            className={`h-full w-full transition-opacity duration-[1500ms] ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            <Suspense fallback={null}>
              <LawScene onReady={handleReady} />
            </Suspense>
          </div>
        ) : (
          <img
            src="/images/1.jpg"
            alt={t.hero.sceneAlt}
            className="h-full w-full object-cover opacity-80"
          />
        )}
      </div>
    </section>
  );
}