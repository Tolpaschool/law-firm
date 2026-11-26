import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import lawyers from "../data/lawyers.json";
import { config } from "../config";
import { useLanguage } from "../hooks/useLanguage";

export default function BookingConfirmation({ booking, onNew }) {
  const { t, lang } = useLanguage();
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const lawyer = lawyers.find((item) => item.id === booking.lawyerId);
  const lawyerName = lawyer ? lawyer.name[lang] : "";
  const typeLabel = t.booking.types[booking.type];

  const dateLabel = new Date(`${booking.date}T00:00:00`).toLocaleDateString(
    lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB",
    { weekday: "long", year: "numeric", month: "long", day: "numeric" }
  );

  const message = [
    t.booking.whatsappIntro,
    `${t.booking.ref}: ${booking.id}`,
    `${t.booking.fields.name}: ${booking.name}`,
    `${t.booking.fields.type}: ${typeLabel}`,
    `${t.booking.fields.lawyer}: ${lawyerName}`,
    `${t.booking.fields.date}: ${booking.date}`,
    `${t.booking.fields.time}: ${booking.time}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  const rows = [
    [t.booking.ref, booking.id],
    [t.booking.fields.type, typeLabel],
    [t.booking.fields.lawyer, lawyerName],
    [t.booking.fields.date, dateLabel],
    [t.booking.fields.time, booking.time],
  ];

  return (
    <motion.div
      ref={ref}
      role="status"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="rounded-3xl border border-ink bg-white p-8 text-center md:p-12"
    >
      <CheckCircle2 size={48} strokeWidth={1.25} className="mx-auto text-ink" />
      <h3 className="mt-6 text-2xl md:text-3xl">{t.booking.confirmation.title}</h3>
      <p className="mx-auto mt-3 max-w-md text-muted">
        {t.booking.confirmation.text}
      </p>

      <dl className="mx-auto mt-10 max-w-md divide-y divide-line text-start">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 py-3">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black"
        >
          <MessageCircle size={20} />
          {t.booking.confirmation.whatsapp}
        </a>
        <button
          onClick={onNew}
          className="rounded-full border border-ink px-8 py-3.5 font-medium text-ink transition hover:bg-surface"
        >
          {t.booking.confirmation.another}
        </button>
      </div>
    </motion.div>
  );
}