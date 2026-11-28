import { useState } from "react";
import { useForm } from "react-hook-form";
import Field from "./Field";
import { addLibraryItem } from "../lib/library";
import { inputClass } from "../lib/styles";
import { useLanguage } from "../hooks/useLanguage";

const categoryKeys = ["laws", "articles", "templates", "rulings"];

export default function AdminLibraryForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      category: "laws",
      year: new Date().getFullYear(),
      titleAr: "",
      titleEn: "",
      summaryAr: "",
      summaryEn: "",
      contentAr: "",
      contentEn: "",
    },
  });

  const required = t.admin.library.required;

  const onSubmit = async (v) => {
    setStatus(null);
    try {
       await addLibraryItem({
        category: v.category,
        year: Number(v.year),
        title: { ar: v.titleAr, en: v.titleEn },
        summary: { ar: v.summaryAr, en: v.summaryEn },
        content: { ar: v.contentAr, en: v.contentEn },
      });
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-line bg-white p-6 md:p-10"
    >
      <h2 className="text-2xl">{t.admin.library.formTitle}</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Field label={t.admin.library.category}>
          <select className={inputClass} {...register("category")}>
            {categoryKeys.map((key) => (
              <option key={key} value={key}>
                {t.library.categories[key]}
              </option>
            ))}
          </select>
        </Field>

        <Field label={t.admin.library.year} error={errors.year?.message}>
          <input
            type="number"
            dir="ltr"
            className={inputClass}
            aria-invalid={errors.year ? "true" : "false"}
            {...register("year", {
              required,
              min: { value: 1900, message: t.admin.library.yearError },
              max: { value: 2100, message: t.admin.library.yearError },
            })}
          />
        </Field>

        <Field label={t.admin.library.titleAr} error={errors.titleAr?.message}>
          <input
            type="text"
            className={inputClass}
            aria-invalid={errors.titleAr ? "true" : "false"}
            {...register("titleAr", { required })}
          />
        </Field>

        <Field label={t.admin.library.titleEn} error={errors.titleEn?.message}>
          <input
            type="text"
            dir="ltr"
            className={inputClass}
            aria-invalid={errors.titleEn ? "true" : "false"}
            {...register("titleEn", { required })}
          />
        </Field>

        <Field
          label={t.admin.library.summaryAr}
          error={errors.summaryAr?.message}
        >
          <textarea
            rows={3}
            className={inputClass}
            aria-invalid={errors.summaryAr ? "true" : "false"}
            {...register("summaryAr", { required })}
          />
        </Field>

        <Field
          label={t.admin.library.summaryEn}
          error={errors.summaryEn?.message}
        >
          <textarea
            rows={3}
            dir="ltr"
            className={inputClass}
            aria-invalid={errors.summaryEn ? "true" : "false"}
            {...register("summaryEn", { required })}
          />
        </Field>

        <Field
          label={t.admin.library.contentAr}
          error={errors.contentAr?.message}
        >
          <textarea
            rows={6}
            className={inputClass}
            aria-invalid={errors.contentAr ? "true" : "false"}
            {...register("contentAr", { required })}
          />
        </Field>

        <Field
          label={t.admin.library.contentEn}
          error={errors.contentEn?.message}
        >
          <textarea
            rows={6}
            dir="ltr"
            className={inputClass}
            aria-invalid={errors.contentEn ? "true" : "false"}
            {...register("contentEn", { required })}
          />
        </Field>
      </div>

      {status === "success" && (
        <p
          role="status"
          className="mt-6 rounded-2xl border border-ink bg-surface px-5 py-4 text-sm text-ink"
        >
          {t.admin.library.success}
        </p>
      )}
      {status === "error" && (
        <p
          role="alert"
          className="mt-6 rounded-2xl border border-red-600 bg-red-50 px-5 py-4 text-sm text-red-700"
        >
          {t.admin.library.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 rounded-full bg-ink px-8 py-3.5 font-medium text-white transition hover:bg-black disabled:opacity-60"
      >
        {isSubmitting ? t.admin.library.saving : t.admin.library.submit}
      </button>
    </form>
  );
}