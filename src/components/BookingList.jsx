
function BookingList({ bookings }) {
  return (
    <section className="booking-list">
      <h2>Booked Tickets</h2>

      {bookings.length === 0 ? (
        <p>No bookings available.</p>
      ) : (
        <div className="booking-items">
          {bookings.map((booking) => (
            <div className="booking-card" key={booking.bookingId}>
              <h3>{booking.passengerName}</h3>

              <p>
                Booking ID: <strong>{booking.bookingId}</strong>
              </p>

              <p>
                Seats: {booking.seats.join(", ")}
              </p>

              <p>
                Total Amount: ₹{booking.totalAmount}
              </p>

              <p>
                Booking Date: {booking.bookingDate}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default BookingList;
