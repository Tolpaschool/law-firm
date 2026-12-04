import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import Field from "../components/Field";
import SectionTitle from "../components/SectionTitle";
import BookingConfirmation from "../components/BookingConfirmation";
import lawyers from "../data/lawyers.json";
import { config } from "../config";
import { createBooking, getTakenSlots } from "../lib/bookings";
import { useLanguage } from "../hooks/useLanguage";

const typeKeys = ["general", "contract", "case", "research"];

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-5 py-3.5 text-ink outline-none transition focus:border-ink aria-invalid:border-red-600";

function toDateInput(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isWorkingDay(value) {
  const day = new Date(`${value}T00:00:00`).getDay();
  return !config.weekendDays.includes(day);
}

function isPastSlot(slot) {
  const [hours, minutes] = slot.split(":").map(Number);
  const now = new Date();
  return hours * 60 + minutes <= now.getHours() * 60 + now.getMinutes();
}

export default function Booking() {
  const { t, lang } = useLanguage();
  const [confirmed, setConfirmed] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      type: "",
      lawyerId: "",
      date: "",
      time: "",
      name: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  const lawyerId = watch("lawyerId");
  const date = watch("date");
  const today = toDateInput(new Date());

  useEffect(() => {
    setValue("time", "");
  }, [lawyerId, date, setValue]);
    useEffect(() => {
    const onSelectLawyer = (event) => {
      setValue("lawyerId", event.detail, { shouldValidate: true });
    };

    window.addEventListener("select-lawyer", onSelectLawyer);
    return () => window.removeEventListener("select-lawyer", onSelectLawyer);
  }, [setValue]);
  const canShowSlots = Boolean(
    lawyerId && date && date >= today && isWorkingDay(date),
  );
  const [takenSlots, setTakenSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(false);
  const [slotsVersion, setSlotsVersion] = useState(0);

  useEffect(() => {
    if (!canShowSlots) {
      setTakenSlots([]);
      return;
    }

    let cancelled = false;
    setSlotsLoading(true);
    setSlotsError(false);

    getTakenSlots(lawyerId, date)
      .then((slots) => {
        if (!cancelled) setTakenSlots(slots);
      })
      .catch(() => {
        if (!cancelled) setSlotsError(true);
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lawyerId, date, canShowSlots, slotsVersion]);
  const onSubmit = async (values) => {
    setSubmitError("");
    try {
      const booking = await createBooking({ ...values, lang });
      setConfirmed(booking);
      reset();
    } catch (error) {
      setValue("time", "");
      if (error.message === "SLOT_TAKEN") setSlotsVersion((v) => v + 1);
      setSubmitError(
        error.message === "SLOT_TAKEN"
          ? t.booking.errors.slotTaken
          : t.booking.errors.generic,
      );
    }
  };

  return (
    <section id="booking" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionTitle title={t.booking.title} text={t.booking.text} />

        {confirmed ? (
          <BookingConfirmation
            booking={confirmed}
            onNew={() => setConfirmed(null)}
          />
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-3xl border border-line bg-white p-6 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Field label={t.booking.fields.type} error={errors.type?.message}>
                <select
                  className={inputClass}
                  aria-invalid={errors.type ? "true" : "false"}
                  {...register("type", { required: t.booking.errors.required })}
                >
                  <option value="">{t.booking.placeholders.type}</option>
                  {typeKeys.map((key) => (
                    <option key={key} value={key}>
                      {t.booking.types[key]}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label={t.booking.fields.lawyer}
                error={errors.lawyerId?.message}
              >
                <select
                  className={inputClass}
                  aria-invalid={errors.lawyerId ? "true" : "false"}
                  {...register("lawyerId", {
                    required: t.booking.errors.required,
                  })}
                >
                  <option value="">{t.booking.placeholders.lawyer}</option>
                  {lawyers.map((lawyer) => (
                    <option key={lawyer.id} value={lawyer.id}>
                      {lawyer.name[lang]} — {lawyer.specialty[lang]}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label={t.booking.fields.date}
                error={errors.date?.message}
                className="md:col-span-2"
              >
                <input
                  type="date"
                  min={today}
                  className={inputClass}
                  aria-invalid={errors.date ? "true" : "false"}
                  {...register("date", {
                    required: t.booking.errors.required,
                    validate: {
                      future: (value) =>
                        value >= today || t.booking.errors.past,
                      working: (value) =>
                        isWorkingDay(value) || t.booking.errors.weekend,
                    },
                  })}
                />
              </Field>

              <fieldset className="md:col-span-2">
                <legend className="mb-3 text-sm font-medium text-ink">
                  {t.booking.fields.time}
                </legend>

                {canShowSlots ? (
                  <>
                    {slotsError && (
                      <p role="alert" className="mb-3 text-sm text-red-700">
                        {t.booking.slotsError}
                      </p>
                    )}
                    {slotsLoading && (
                      <p className="mb-3 text-sm text-muted">
                        {t.booking.slotsLoading}
                      </p>
                    )}

                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {config.slots.map((slot) => {
                        const disabled =
                          slotsLoading ||
                          takenSlots.includes(slot) ||
                          (date === today && isPastSlot(slot));

                        return (
                          <label key={slot} className="relative">
                            <input
                              type="radio"
                              value={slot}
                              disabled={disabled}
                              className="peer sr-only"
                              {...register("time", {
                                required: t.booking.errors.time,
                              })}
                            />
                            <span
                              dir="ltr"
                              className="block cursor-pointer rounded-2xl border border-line bg-white py-3 text-center text-sm text-ink transition hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-disabled:cursor-not-allowed peer-disabled:bg-surface peer-disabled:text-muted peer-disabled:line-through"
                            >
                              {slot}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-muted">{t.booking.slotsHint}</p>
                )}

                {errors.time && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    {errors.time.message}
                  </p>
                )}
              </fieldset>

              <Field label={t.booking.fields.name} error={errors.name?.message}>
                <input
                  type="text"
                  placeholder={t.booking.placeholders.name}
                  className={inputClass}
                  aria-invalid={errors.name ? "true" : "false"}
                  {...register("name", {
                    required: t.booking.errors.required,
                    minLength: { value: 3, message: t.booking.errors.name },
                  })}
                />
              </Field>

              <Field
                label={t.booking.fields.phone}
                error={errors.phone?.message}
              >
                <input
                  type="tel"
                  dir="ltr"
                  placeholder={t.booking.placeholders.phone}
                  className={inputClass}
                  aria-invalid={errors.phone ? "true" : "false"}
                  {...register("phone", {
                    required: t.booking.errors.required,
                    pattern: {
                      value: /^\+?[0-9\s-]{9,15}$/,
                      message: t.booking.errors.phone,
                    },
                  })}
                />
              </Field>

              <Field
                label={t.booking.fields.email}
                error={errors.email?.message}
                className="md:col-span-2"
              >
                <input
                  type="email"
                  dir="ltr"
                  placeholder={t.booking.placeholders.email}
                  className={inputClass}
                  aria-invalid={errors.email ? "true" : "false"}
                  {...register("email", {
                    required: t.booking.errors.required,
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: t.booking.errors.email,
                    },
                  })}
                />
              </Field>

              <Field
                label={t.booking.fields.notes}
                error={errors.notes?.message}
                className="md:col-span-2"
              >
                <textarea
                  rows={4}
                  maxLength={500}
                  placeholder={t.booking.placeholders.notes}
                  className={inputClass}
                  aria-invalid={errors.notes ? "true" : "false"}
                  {...register("notes", {
                    required: t.booking.errors.required,
                    minLength: { value: 10, message: t.booking.errors.notes },
                  })}
                />
              </Field>
            </div>

            {submitError && (
              <p
                role="alert"
                className="mt-6 rounded-2xl border border-red-600 bg-red-50 px-5 py-4 text-sm text-red-700"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-white transition hover:bg-black disabled:opacity-60"
            >
              {isSubmitting && <Loader2 size={18} className="animate-spin" />}
              {isSubmitting ? t.booking.submitting : t.booking.submit}
            </button>

            <p className="mt-4 text-center text-sm text-muted">
              {t.booking.workingDays}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
