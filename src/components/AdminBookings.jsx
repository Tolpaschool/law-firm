import { useState } from "react";
import lawyers from "../data/lawyers.json";
import { getBookings, updateBookingStatus } from "../lib/bookings";
import { useLanguage } from "../hooks/useLanguage";

const filters = ["all", "pending", "confirmed", "cancelled"];

const badgeClass = {
  pending: "bg-surface text-ink",
  confirmed: "bg-ink text-white",
  cancelled: "bg-surface text-muted line-through",
};

export default function AdminBookings() {
  const { t, lang } = useLanguage();
  const [bookings, setBookings] = useState(getBookings);
  const [filter, setFilter] = useState("all");

  const changeStatus = (id, status) => {
    setBookings(updateBookingStatus(id, status));
  };

  const countOf = (key) =>
    key === "all"
      ? bookings.length
      : bookings.filter((b) => b.status === key).length;

  const visible =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div>
      <p className="mb-6 text-sm text-muted">{t.admin.bookings.note}</p>

      <div className="flex flex-wrap gap-3">
        {filters.map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
              filter === key
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-ink hover:border-ink"
            }`}
          >
            {t.admin.bookings.filters[key]} ({countOf(key)})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-center text-muted">{t.admin.bookings.empty}</p>
      ) : (
        <div className="mt-8 space-y-4">
          {visible.map((b) => {
            const lawyer = lawyers.find((l) => l.id === b.lawyerId);

            return (
              <article
                key={b.id}
                className="rounded-3xl border border-line bg-white p-6 md:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-medium text-ink" dir="ltr">
                        {b.id}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${badgeClass[b.status]}`}
                      >
                        {t.admin.bookings.filters[b.status]}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl">{b.name}</h3>
                    <p className="mt-1 text-muted">
                      {t.booking.types[b.type]}
                      {lawyer ? ` — ${lawyer.name[lang]}` : ""}
                    </p>
                  </div>

                  <div className="text-end">
                    <p className="font-medium text-ink" dir="ltr">
                      {b.date}
                    </p>
                    <p className="text-muted" dir="ltr">
                      {b.time}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
                  <a href={`tel:${b.phone}`} dir="ltr" className="hover:text-ink">
                    {b.phone}
                  </a>
                  <a href={`mailto:${b.email}`} dir="ltr" className="hover:text-ink">
                    {b.email}
                  </a>
                </div>

                <p className="mt-4 text-ink">{b.notes}</p>

                {b.status !== "cancelled" && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {b.status === "pending" && (
                      <button
                        onClick={() => changeStatus(b.id, "confirmed")}
                        className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black"
                      >
                        {t.admin.bookings.confirm}
                      </button>
                    )}
                    <button
                      onClick={() => changeStatus(b.id, "cancelled")}
                      className="rounded-full border border-line px-6 py-2.5 text-sm font-medium text-ink transition hover:border-ink"
                    >
                      {t.admin.bookings.cancel}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}