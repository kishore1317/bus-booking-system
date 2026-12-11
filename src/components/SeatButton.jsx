
function SeatButton({
  seat,
  isBooked,
  isSelected,
  onSeatClick,
}) {
  const seatClass = isBooked
    ? "booked"
    : isSelected
    ? "selected"
    : "available";

  return (
    <button
      className={`seat ${seatClass}`}
      disabled={isBooked}
      onClick={() => onSeatClick(seat)}
      title={`${seat.id} - ₹${seat.price}`}
    >
      {seat.id}
    </button>
  );
}

export default SeatButton;
