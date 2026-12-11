
import { useEffect, useState } from "react";

import Header from "./components/Header";
import SeatLayout from "./components/SeatLayout";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import CancelBooking from "./components/CancelBooking";

import seats from "./data/seats";

import {
  getBookings,
  saveBookings,
} from "./utils/bookingStorage";

import "./App.css";

function App() {
  const [bookings, setBookings] = useState(getBookings);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [message, setMessage] = useState("");

  // Get all booked seats
  const bookedSeats = bookings.flatMap(
    (booking) => booking.seats
  );

  // Calculate total amount
  const totalAmount = selectedSeats.reduce(
    (total, seatId) => {
      const seat = seats.find(
        (item) => item.id === seatId
      );

      return total + (seat ? seat.price : 0);
    },
    0
  );

  // Save bookings in localStorage
  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  // Handle seat selection
  const handleSeatClick = (seat) => {
    setMessage("");

    if (bookedSeats.includes(seat.id)) return;

    if (selectedSeats.includes(seat.id)) {
      setSelectedSeats((prev) =>
        prev.filter((id) => id !== seat.id)
      );
      return;
    }

    if (selectedSeats.length >= 6) {
      setMessage("Maximum 6 seats allowed per booking.");
      return;
    }

    setSelectedSeats((prev) => [
      ...prev,
      seat.id,
    ]);
  };

  // Generate unique booking ID
  const generateBookingId = () =>
    `BUS-${crypto.randomUUID()}`;

  // Confirm booking
  const handleBooking = (passengerName) => {
    if (selectedSeats.length === 0) {
      setMessage("Please select seats.");
      return;
    }

    const bookingId = generateBookingId();

    const newBooking = {
      bookingId,
      passengerName,
      seats: [...selectedSeats],
      totalAmount,
      bookingDate: new Date().toLocaleString(),
    };

    setBookings((prev) => [
      ...prev,
      newBooking,
    ]);

    setSelectedSeats([]);

    setMessage(
      `Booking successful! Your ID: ${bookingId}`
    );
  };

  // Cancel booking
  const handleCancelBooking = (bookingId) => {
    const booking = bookings.find(
      (item) =>
        item.bookingId.toLowerCase() ===
        bookingId.toLowerCase()
    );

    if (!booking) {
      setMessage("Invalid Booking ID.");
      return;
    }

    setBookings((prev) =>
      prev.filter(
        (item) => item.bookingId !== booking.bookingId
      )
    );

    setSelectedSeats((prev) =>
      prev.filter(
        (id) => !booking.seats.includes(id)
      )
    );

    setMessage(
      `Booking cancelled! Seats: ${booking.seats.join(", ")}`
    );
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <div className="booking-layout">
          <SeatLayout
            bookedSeats={bookedSeats}
            selectedSeats={selectedSeats}
            onSeatClick={handleSeatClick}
          />

          <div className="right-panel">
            <BookingForm
              selectedSeats={selectedSeats}
              totalAmount={totalAmount}
              onConfirm={handleBooking}
            />

            <CancelBooking
              onCancel={handleCancelBooking}
            />
          </div>
        </div>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

        <BookingList bookings={bookings} />
      </main>
    </div>
  );
}

export default App;
