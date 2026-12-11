
import { useState } from "react";

function CancelBooking({ onCancel }) {
  const [bookingId, setBookingId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bookingId.trim()) return;

    onCancel(bookingId.trim());

    setBookingId("");
  };

  return (
    <section className="cancel-section">
      <h2>Cancel Ticket</h2>

      <form onSubmit={handleSubmit}>
        <label>Booking ID</label>

        <input
          type="text"
          placeholder="Enter Booking ID"
          value={bookingId}
          onChange={(e) => setBookingId(e.target.value)}
        />

        <button
          type="submit"
          className="cancel-btn"
          disabled={!bookingId.trim()}
        >
          Cancel Booking
        </button>
      </form>
    </section>
  );
}

export default CancelBooking;
