import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import lawyers from "../data/lawyers.json";
import { useLanguage } from "../hooks/useLanguage";

function LawyerPhoto({ src, name }) {
  const [failed, setFailed] = useState(false);
  const initial = name.replace(/^أ\.\s*/, "").trim().charAt(0);

  if (!src || failed) {
    return (
      <div className="flex h-full min-h-[320px] w-full items-center justify-center bg-surface font-heading text-8xl text-ink/30">
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full min-h-[320px] w-full object-cover object-top"
    />
  );
}

export default function Team() {
  const { t, lang } = useLanguage();

  const goToBooking = (lawyerId) => {
    window.dispatchEvent(new CustomEvent("select-lawyer", { detail: lawyerId }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="team" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title={t.team.title} text={t.team.text} />

        <div className="space-y-6 pb-8">
          {lawyers.map((lawyer, index) => (
            <article
              key={lawyer.id}
              style={{ "--stack-top": `${96 + index * 24}px` }}
              className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_40px_rgba(14,20,24,0.08)] lg:sticky lg:top-[var(--stack-top)] lg:min-h-[440px] lg:grid-cols-2"
            >
              <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                <div>
                  <span className="font-heading text-6xl text-ink/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-3xl md:text-4xl">
                    {lawyer.name[lang]}
                  </h3>
                  <p className="mt-2 text-lg text-muted">
                    {lawyer.specialty[lang]}
                  </p>
                  <p className="mt-6">{lawyer.bio[lang]}</p>
                  <p className="mt-4 text-sm font-medium text-ink">
                    {lawyer.experience[lang]}
                  </p>
                </div>

                <button
                  onClick={() => goToBooking(lawyer.id)}
                  className="self-start rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black"
                >
                  {t.team.bookWith} {lawyer.name[lang]}
                </button>
              </div>

              <LawyerPhoto src={lawyer.photo} name={lawyer.name[lang]} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}