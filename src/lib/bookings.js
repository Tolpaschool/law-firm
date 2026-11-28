import { supabase } from "./supabase";

function makeId() {
  const time = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `BK-${time}${random}`;
}

function fromRow(row) {
  return {
    id: row.id,
    lawyerId: row.lawyer_id,
    date: row.booking_date,
    time: row.slot_time,
    type: row.type,
    name: row.name,
    phone: row.phone,
    email: row.email,
    notes: row.notes,
    lang: row.lang,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function getTakenSlots(lawyerId, date) {
  const { data, error } = await supabase.rpc("get_taken_slots", {
    p_lawyer_id: lawyerId,
    p_date: date,
  });

  if (error) throw error;
  return (data ?? []).map((row) => row.slot_time);
}

export async function createBooking(values) {
  const id = makeId();

  const { error } = await supabase.from("bookings").insert({
    id,
    lawyer_id: values.lawyerId,
    booking_date: values.date,
    slot_time: values.time,
    type: values.type,
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    notes: values.notes.trim(),
    lang: values.lang,
  });

  if (error) {
    if (error.code === "23505") throw new Error("SLOT_TAKEN");
    throw new Error("BOOKING_FAILED");
  }

  return {
    ...values,
    id,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}

export async function getBookings() {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []).map(fromRow);
}

export async function updateBookingStatus(id, status) {
  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id);

  if (error) throw error;
}