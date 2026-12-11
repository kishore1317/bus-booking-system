
const rows = ["A", "B", "C", "D", "E"];

const seats = rows.flatMap((row, rowIndex) =>
  Array.from({ length: 8 }, (_, index) => ({
    id: `${row}${index + 1}`,
    row: row,
    seatNumber: index + 1,
    price: rowIndex < 3 ? 150 : 250,
  }))
);

export default seats;
