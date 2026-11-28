import { useEffect, useState } from "react";
import { BellRing } from "lucide-react";
import { getHearings } from "../lib/cases";
import {
  daysUntil,
  formatDate,
  toDateString,
  todayString,
} from "../lib/dates";
import { useLanguage } from "../hooks/useLanguage";

export default function UpcomingHearings({ refreshKey }) {
  const { t, lang } = useLanguage();
  const u = t.admin.upcoming;
  const [items, setItems] = useState([]);

  useEffect(() => {
    let cancelled = false;

    const end = new Date();
    end.setDate(end.getDate() + 7);

    getHearings(todayString(), toDateString(end))
      .then((rows) => {
        if (!cancelled) setItems(rows);
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      });

    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  if (items.length === 0) return null;

  const daysLabel = (days) => {
    if (days === 0) return u.today;
    if (days === 1) return u.tomorrow;
    return u.other.replace("{n}", days);
  };

  return (
    <section
      role="status"
      className="mb-10 rounded-3xl bg-ink p-6 text-white md:p-8"
    >
      <div className="flex items-center gap-3">
        <BellRing size={22} strokeWidth={1.5} />
        <h2 className="text-xl text-white md:text-2xl">{u.title}</h2>
      </div>

      <ul className="mt-6 divide-y divide-white/15">
        {items.map((item) => {
          const message = u.reminder
            .replace("{date}", formatDate(item.date, lang))
            .replace("{number}", item.caseNumber)
            .replace("{client}", item.clientName);

          return (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-4"
            >
              <p className="text-white/90">
                {message}
                {item.time ? ` — ${item.time}` : ""}
              </p>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink">
                {daysLabel(daysUntil(item.date))}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}