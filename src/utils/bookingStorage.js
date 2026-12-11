
const STORAGE_KEY = "busBookings";

// Get saved bookings
export const getBookings = () => {
  try {
    const savedBookings = localStorage.getItem(STORAGE_KEY);

    return savedBookings
      ? JSON.parse(savedBookings)
      : [];
  } catch {
    return [];
  }
};

// Save bookings
export const saveBookings = (bookings) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookings)
  );
};
