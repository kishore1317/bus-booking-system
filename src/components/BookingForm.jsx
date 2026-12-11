
import { useState } from "react";

function BookingForm({ selectedSeats, totalAmount, onConfirm }) {
  const [passengerName, setPassengerName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!passengerName.trim()) return;

    onConfirm(passengerName.trim());

    setPassengerName("");
  };

  return (
    <section className="details-section">
      <h2>Booking Details</h2>

      <form onSubmit={handleSubmit}>
        <label>Passenger Name</label>

        <input
          type="text"
          placeholder="Enter passenger name"
          value={passengerName}
          onChange={(e) => setPassengerName(e.target.value)}
        />

        <div className="summary">
          <p>
            Selected Seats:{" "}
            <strong>
              {selectedSeats.length
                ? selectedSeats.join(", ")
                : "None"}
            </strong>
          </p>

          <p>
            Number of Seats: <strong>{selectedSeats.length}</strong>
          </p>

          <h3>Total Amount: ₹{totalAmount}</h3>
        </div>

        <button
          type="submit"
          className="confirm-btn"
          disabled={
            selectedSeats.length === 0 ||
            !passengerName.trim()
          }
        >
          Confirm Booking
        </button>
      </form>
    </section>
  );
}

export default BookingForm;
