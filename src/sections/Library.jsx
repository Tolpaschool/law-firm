import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Download, Search } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import LibraryModal from "../components/LibraryModal";
import {
  baseItems,
  downloadItem,
  getCustomItems,
  normalize,
} from "../lib/library";
import { useLanguage } from "../hooks/useLanguage";

const categories = ["all", "laws", "articles", "templates", "rulings"];

export default function Library() {
  const { t, lang } = useLanguage();
  const [items, setItems] = useState(baseItems);

  useEffect(() => {
    let cancelled = false;

    getCustomItems().then((custom) => {
      if (!cancelled) setItems([...custom, ...baseItems]);
    });

    return () => {
      cancelled = true;
    };
  }, []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState(null);

  const closeModal = useCallback(() => setSelected(null), []);

  const filtered = useMemo(() => {
    const search = normalize(query.trim());

    return items.filter((item) => {
      const matchCategory = category === "all" || item.category === category;
      const text = normalize(`${item.title[lang]} ${item.summary[lang]}`);
      return matchCategory && text.includes(search);
    });
  }, [items, query, category, lang]);

  return (
    <section id="library" className="scroll-mt-20 bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title={t.library.title} text={t.library.text} />

        <div className="relative mx-auto max-w-xl">
          <Search
            size={20}
            className="pointer-events-none absolute start-5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.library.searchPlaceholder}
            aria-label={t.library.searchPlaceholder}
            className="w-full rounded-full border border-line bg-white py-4 pe-6 ps-14 outline-none transition focus:border-ink"
          />
        </div>

        <div
          role="group"
          aria-label={t.library.categoriesLabel}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {categories.map((key) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              aria-pressed={category === key}
              className={`rounded-full border px-6 py-2.5 text-sm font-medium transition ${
                category === key
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink hover:border-ink"
              }`}
            >
              {t.library.categories[key]}
            </button>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted" aria-live="polite">
          {filtered.length} {t.library.results}
        </p>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-lg text-muted">
            {t.library.noResults}
          </p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <Reveal
                key={item.id}
                delay={(index % 3) * 0.1}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors duration-500 hover:border-ink">
                  <div className="flex items-center justify-between text-sm">
                    <span className="rounded-full bg-surface px-3 py-1 text-ink">
                      {t.library.categories[item.category]}
                    </span>
                    <span className="text-muted">{item.year}</span>
                  </div>

                  <h3 className="mt-6 text-xl">{item.title[lang]}</h3>
                  <p className="mt-3 flex-1 text-muted">{item.summary[lang]}</p>

                  <div className="mt-8 flex items-center gap-3">
                    <button
                      onClick={() => setSelected(item)}
                      className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black"
                    >
                      {t.library.read}
                    </button>
                    <button
                      onClick={() => downloadItem(item, lang)}
                      aria-label={t.library.download}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink"
                    >
                      <Download size={18} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <LibraryModal
            key={selected.id}
            item={selected}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
