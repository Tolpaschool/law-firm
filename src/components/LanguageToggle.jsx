import { Globe } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

export default function LanguageToggle() {
  const { t, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      aria-label="Change language"
      className="flex items-center gap-2 px-4 py-2 rounded-full border border-line text-ink text-sm font-medium transition hover:bg-surface"
    >
      <Globe size={16} />
      {t.langButton}
    </button>
  );
}