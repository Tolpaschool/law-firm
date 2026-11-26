import { useState } from "react";
import { Link } from "react-router-dom";
import LanguageToggle from "./LanguageToggle";
import { loginAdmin } from "../lib/auth";
import { inputClass } from "../lib/styles";
import { useLanguage } from "../hooks/useLanguage";

export default function AdminLogin({ onSuccess }) {
  const { t } = useLanguage();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loginAdmin(password)) {
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="text-sm text-muted transition hover:text-ink">
            {t.admin.back}
          </Link>
          <LanguageToggle />
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-line bg-white p-8 md:p-10"
        >
          <h1 className="text-3xl">{t.admin.loginTitle}</h1>
          <p className="mt-3 text-muted">{t.admin.loginText}</p>

          <label className="mt-8 block">
            <span className="mb-2 block text-sm font-medium text-ink">
              {t.admin.password}
            </span>
            <input
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError(false);
              }}
              autoComplete="current-password"
              aria-invalid={error ? "true" : "false"}
              className={inputClass}
            />
          </label>

          {error && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              {t.admin.wrong}
            </p>
          )}

          <button
            type="submit"
            className="mt-8 w-full rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black"
          >
            {t.admin.login}
          </button>

          <p className="mt-6 text-center text-xs text-muted">
            {t.admin.demoNote}
          </p>
        </form>
      </div>
    </main>
  );
}