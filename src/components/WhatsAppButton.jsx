import { MessageCircle } from "lucide-react";
import { config } from "../config";
import { useLanguage } from "../hooks/useLanguage";

export default function WhatsAppButton() {
  const { t } = useLanguage();

  const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    t.whatsapp.hello
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      className="fixed bottom-6 end-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-lg transition hover:scale-105 hover:bg-black"
    >
      <MessageCircle size={26} />
    </a>
  );
}