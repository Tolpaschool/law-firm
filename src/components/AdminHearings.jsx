import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Field from "./Field";
import {
  addHearing,
  deleteHearing,
  getCases,
  getHearings,
} from "../lib/cases";
import { formatDateShort, monthLabel, monthRange, todayString } from "../lib/dates";
import { inputClass } from "../lib/styles";
import { useLanguage } from "../hooks/useLanguage";

export default function AdminHearings({ onChange }) {
  const { t, lang } = useLanguage();
  const h = t.admin.hearings;

  const [view, setView] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [cases, setCases] = useState([]);
  const [hearings, setHearings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const loadHearings = useCallback(async () => {
    setLoading(true);
    setLoadFailed(false);
    try {
      const { from, to } = monthRange(view.year, view.month);
      setHearings(await getHearings(from, to));
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, [view]);

  useEffect(() => {
    loadHearings();
  }, [loadHearings]);

  useEffect(() => {
    getCases()
      .then(setCases)
      .catch(() => setCases([]));
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: { caseId: "", date: todayString(), time: "", notes: "" },
  });

  const moveMonth = (delta) => {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };

  const onSubmit = async (values) => {
    setSaveFailed(false);
    try {
      await addHearing(values);
      reset({ caseId: "", date: values.date, time: "", notes: "" });

      const d = new Date(`${values.date}T00:00:00`);
      setView({ year: d.getFullYear(), month: d.getMonth() });

      onChange?.();
    } catch {
      setSaveFailed(true);
    }
  };

  const remove = async (id) => {
    if (!window.confirm(h.deleteConfirm)) return;
    setSaveFailed(false);
    try {
      await deleteHearing(id);
      setHearings((list) => list.filter((item) => item.id !== id));
      onChange?.();
    } catch {
      setSaveFailed(true);
    }
  };

  const required = h.required;

  return (
    <div className="space-y-10">
      {cases.length === 0 ? (
        <p className="rounded-3xl border border-line bg-white p-6 text-muted md:p-10">
          {h.noCases}
        </p>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="rounded-3xl border border-line bg-white p-6 md:p-10"
        >
          <h2 className="text-2xl">{h.formTitle}</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Field
              label={h.case}
              error={errors.caseId?.message}
              className="md:col-span-3"
            >
              <select
                className={inputClass}
                aria-invalid={errors.caseId ? "true" : "false"}
                {...register("caseId", { required })}
              >
                <option value="">{h.caseChoose}</option>
                {cases.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.caseNumber} — {item.clientName}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={h.date} error={errors.date?.message}>
              <input
                type="date"
                className={inputClass}
                aria-invalid={errors.date ? "true" : "false"}
                {...register("date", { required })}
              />
            </Field>

            <Field label={h.time}>
              <input
                type="time"
                dir="ltr"
                className={inputClass}
                {...register("time")}
              />
            </Field>

            <Field label={h.notes}>
              <input
                type="text"
                className={inputClass}
                {...register("notes")}
              />
            </Field>
          </div>

          {saveFailed && (
            <p
              role="alert"
              className="mt-6 rounded-2xl border border-red-600 bg-red-50 px-5 py-4 text-sm text-red-700"
            >
              {h.saveError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-8 rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black disabled:opacity-60"
          >
            {isSubmitting ? h.saving : h.submit}
          </button>
        </form>
      )}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => moveMonth(-1)}
            className="rounded-full border border-line bg-white px-5 py-2 text-sm font-medium text-ink transition hover:border-ink"
          >
            {h.prev}
          </button>

          <h2 className="text-2xl">
            {monthLabel(view.year, view.month, lang)}
          </h2>

          <button
            onClick={() => moveMonth(1)}
            className="rounded-full border border-line bg-white px-5 py-2 text-sm font-medium text-ink transition hover:border-ink"
          >
            {h.next}
          </button>
        </div>

        {loading ? (
          <p className="mt-8 text-center text-muted">{h.loading}</p>
        ) : loadFailed ? (
          <p role="alert" className="mt-8 text-center text-red-700">
            {h.loadError}
          </p>
        ) : hearings.length === 0 ? (
          <p className="mt-8 text-center text-muted">{h.empty}</p>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[640px] text-start text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  {["date", "time", "case", "client", "court", "notes"].map(
                    (key) => (
                      <th key={key} className="px-5 py-4 text-start font-medium">
                        {h.columns[key]}
                      </th>
                    )
                  )}
                  <th className="px-5 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {hearings.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-4 font-medium text-ink">
                      {formatDateShort(item.date, lang)}
                    </td>
                    <td className="px-5 py-4 text-ink" dir="ltr">
                      {item.time || "—"}
                    </td>
                    <td className="px-5 py-4 text-ink" dir="ltr">
                      {item.caseNumber}
                    </td>
                    <td className="px-5 py-4 text-ink">{item.clientName}</td>
                    <td className="px-5 py-4 text-muted">
                      {item.court || "—"}
                    </td>
                    <td className="px-5 py-4 text-muted">
                      {item.notes || "—"}
                    </td>
                    <td className="px-5 py-4 text-end">
                      <button
                        onClick={() => remove(item.id)}
                        className="text-muted transition hover:text-red-700"
                      >
                        {h.delete}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}