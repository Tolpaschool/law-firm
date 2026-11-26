const STORAGE_KEY = "law_bookings";

export function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getTakenSlots(lawyerId, date) {
  return getBookings()
    .filter(
      (b) =>
        b.lawyerId === lawyerId && b.date === date && b.status !== "cancelled"
    )
    .map((b) => b.time);
}

export async function createBooking(data) {
  const bookings = getBookings();

  const taken = bookings.some(
    (b) =>
      b.lawyerId === data.lawyerId &&
      b.date === data.date &&
      b.time === data.time &&
      b.status !== "cancelled"
  );
  if (taken) throw new Error("SLOT_TAKEN");

  const booking = {
    ...data,
    id: `BK-${Date.now().toString(36).toUpperCase()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...bookings]));
  } catch {
    throw new Error("STORAGE_FAILED");
  }

  return booking;
}
export function updateBookingStatus(id, status) {
  const updated = getBookings().map((b) =>
    b.id === id ? { ...b, status } : b
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    /* تجاهل الخطأ */
  }
  return updated;
}