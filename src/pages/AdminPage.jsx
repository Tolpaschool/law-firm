import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminBookings from "../components/AdminBookings";
import AdminCases from "../components/AdminCases";
import AdminHearings from "../components/AdminHearings";
import AdminLibraryForm from "../components/AdminLibraryForm";
import AdminLogin from "../components/AdminLogin";
import LanguageToggle from "../components/LanguageToggle";
import UpcomingHearings from "../components/UpcomingHearings";
import { getSession, logoutAdmin, onAuthChange } from "../lib/auth";
import { useLanguage } from "../hooks/useLanguage";

const tabs = ["bookings", "cases", "hearings", "library"];

export default function AdminPage() {
  const { t } = useLanguage();
  const [session, setSession] = useState(undefined);
  const [tab, setTab] = useState("bookings");
  const [refreshKey, setRefreshKey] = useState(0);

  const bumpRefresh = () => setRefreshKey((key) => key + 1);

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => document.head.removeChild(meta);
  }, []);

  useEffect(() => {
    let active = true;

    getSession()
      .then((s) => {
        if (active) setSession(s);
      })
      .catch(() => {
        if (active) setSession(null);
      });

    const unsubscribe = onAuthChange(setSession);

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  if (session === undefined) return null;
  if (!session) return <AdminLogin />;

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between gap-4 px-6">
          <h1 className="font-heading text-xl text-ink md:text-2xl">
            {t.admin.title}
          </h1>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden text-sm text-muted transition hover:text-ink sm:inline"
            >
              {t.admin.back}
            </Link>
            <LanguageToggle />
            <button
              onClick={logoutAdmin}
              className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white transition hover:bg-black"
            >
              {t.admin.logout}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <UpcomingHearings refreshKey={refreshKey} />

        <div className="mb-10 flex flex-wrap gap-3" role="tablist">
          {tabs.map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`rounded-full border px-6 py-2.5 text-sm font-medium transition ${
                tab === key
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink hover:border-ink"
              }`}
            >
              {t.admin.tabs[key]}
            </button>
          ))}
        </div>

        {tab === "bookings" && <AdminBookings />}
        {tab === "cases" && <AdminCases onChange={bumpRefresh} />}
        {tab === "hearings" && <AdminHearings onChange={bumpRefresh} />}
        {tab === "library" && <AdminLibraryForm />}
      </main>
    </div>
  );
}