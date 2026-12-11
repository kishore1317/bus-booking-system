
import seats from "../data/seats";
import SeatButton from "./SeatButton";
import SeatLegend from "./SeatLegend";

function SeatLayout({ bookedSeats, selectedSeats, onSeatClick }) {
  const rows = ["A", "B", "C", "D", "E"];

  return (
    <section className="seat-section">
      <h2>Select Your Seats</h2>

      <SeatLegend />

      <div className="bus">
        <div className="driver">🚍 DRIVER</div>

        {rows.map((row) => {
          const rowSeats = seats.filter(
            (seat) => seat.row === row
          );

          return (
            <div className="seat-row" key={row}>
              <span className="row-label">{row}</span>

              {rowSeats.slice(0, 4).map((seat) => (
                <div className="seat-slot" key={seat.id}>
                  <SeatButton
                    seat={seat}
                    isBooked={bookedSeats.includes(seat.id)}
                    isSelected={selectedSeats.includes(seat.id)}
                    onSeatClick={onSeatClick}
                  />
                </div>
              ))}

              <div className="aisle-space"></div>

              {rowSeats.slice(4).map((seat) => (
                <div className="seat-slot" key={seat.id}>
                  <SeatButton
                    seat={seat}
                    isBooked={bookedSeats.includes(seat.id)}
                    isSelected={selectedSeats.includes(seat.id)}
                    onSeatClick={onSeatClick}
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <p className="seat-count">
        Total Seats: 40 | Booked: {bookedSeats.length} |
        Available: {40 - bookedSeats.length}
      </p>
    </section>
  );
}

export default SeatLayout;
