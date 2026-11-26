import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { downloadItem } from "../lib/library";
import { useLanguage } from "../hooks/useLanguage";

export default function LibraryModal({ item, onClose }) {
  const { t, lang } = useLanguage();

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={item.title[lang]}
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-8 md:p-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.4 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label={t.library.close}
          className="absolute end-5 top-5 text-muted transition hover:text-ink"
        >
          <X size={24} />
        </button>

        <span className="rounded-full bg-surface px-3 py-1 text-sm text-ink">
          {t.library.categories[item.category]}
        </span>

        <h3 className="mt-6 text-2xl md:text-3xl">{item.title[lang]}</h3>
        <p className="mt-4 text-muted">{item.summary[lang]}</p>
        <p className="mt-6 leading-8 text-ink">{item.content[lang]}</p>

        <button
          onClick={() => downloadItem(item, lang)}
          className="mt-10 flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black"
        >
          <Download size={18} />
          {t.library.download}
        </button>
      </motion.div>
    </motion.div>
  );
}