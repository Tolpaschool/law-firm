import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Field from "./Field";
import lawyers from "../data/lawyers.json";
import {
  addCase,
  deleteCase,
  getCases,
  updateCaseStatus,
} from "../lib/cases";
import { inputClass } from "../lib/styles";
import { useLanguage } from "../hooks/useLanguage";

const statusKeys = ["open", "pending", "closed"];

export default function AdminCases({ onChange }) {
  const { t, lang } = useLanguage();
  const c = t.admin.cases;

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadFailed(false);
    try {
      setCases(await getCases());
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      caseNumber: "",
      clientName: "",
      court: "",
      lawyerId: "",
      notes: "",
    },
  });

  const onSubmit = async (values) => {
    setSaveFailed(false);
    try {
      await addCase(values);
      reset();
      await load();
      onChange?.();
    } catch {
      setSaveFailed(true);
    }
  };

  const changeStatus = async (id, status) => {
    setSaveFailed(false);
    try {
      await updateCaseStatus(id, status);
      setCases((list) =>
        list.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch {
      setSaveFailed(true);
    }
  };

  const remove = async (id) => {
    if (!window.confirm(c.deleteConfirm)) return;
    setSaveFailed(false);
    try {
      await deleteCase(id);
      setCases((list) => list.filter((item) => item.id !== id));
      onChange?.();
    } catch {
      setSaveFailed(true);
    }
  };

  const required = c.required;

  return (
    <div className="space-y-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="rounded-3xl border border-line bg-white p-6 md:p-10"
      >
        <h2 className="text-2xl">{c.formTitle}</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Field label={c.number} error={errors.caseNumber?.message}>
            <input
              type="text"
              dir="ltr"
              className={inputClass}
              aria-invalid={errors.caseNumber ? "true" : "false"}
              {...register("caseNumber", { required })}
            />
          </Field>

          <Field label={c.client} error={errors.clientName?.message}>
            <input
              type="text"
              className={inputClass}
              aria-invalid={errors.clientName ? "true" : "false"}
              {...register("clientName", { required })}
            />
          </Field>

          <Field label={c.court}>
            <input type="text" className={inputClass} {...register("court")} />
          </Field>

          <Field label={c.lawyer}>
            <select className={inputClass} {...register("lawyerId")}>
              <option value="">{c.lawyerNone}</option>
              {lawyers.map((lawyer) => (
                <option key={lawyer.id} value={lawyer.id}>
                  {lawyer.name[lang]}
                </option>
              ))}
            </select>
          </Field>

          <Field label={c.notes} className="md:col-span-2">
            <textarea
              rows={3}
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
            {c.saveError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black disabled:opacity-60"
        >
          {isSubmitting ? c.saving : c.submit}
        </button>
      </form>

      <div>
        <h2 className="text-2xl">{c.listTitle}</h2>

        {loading ? (
          <p className="mt-6 text-muted">{c.loading}</p>
        ) : loadFailed ? (
          <p role="alert" className="mt-6 text-red-700">
            {c.loadError}
          </p>
        ) : cases.length === 0 ? (
          <p className="mt-6 text-muted">{c.empty}</p>
        ) : (
          <div className="mt-6 space-y-4">
            {cases.map((item) => {
              const lawyer = lawyers.find((l) => l.id === item.lawyerId);

              return (
                <article
                  key={item.id}
                  className="rounded-3xl border border-line bg-white p-6 md:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-ink" dir="ltr">
                        {item.caseNumber}
                      </p>
                      <h3 className="mt-2 text-xl">{item.clientName}</h3>
                      <p className="mt-1 text-muted">
                        {[item.court, lawyer ? lawyer.name[lang] : ""]
                          .filter(Boolean)
                          .join(" — ")}
                      </p>
                    </div>

                    <select
                      value={item.status}
                      onChange={(event) =>
                        changeStatus(item.id, event.target.value)
                      }
                      aria-label={c.listTitle}
                      className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink outline-none focus:border-ink"
                    >
                      {statusKeys.map((key) => (
                        <option key={key} value={key}>
                          {c.status[key]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {item.notes && <p className="mt-4 text-ink">{item.notes}</p>}

                  <button
                    onClick={() => remove(item.id)}
                    className="mt-6 rounded-full border border-line px-6 py-2.5 text-sm font-medium text-ink transition hover:border-red-600 hover:text-red-700"
                  >
                    {c.delete}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}