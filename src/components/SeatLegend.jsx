
function SeatLegend() {
  return (
    <div className="legend">

      <div>
        <span className="legend-box available"></span>
        Available
      </div>

      <div>
        <span className="legend-box selected"></span>
        Selected
      </div>

      <div>
        <span className="legend-box booked"></span>
        Booked
      </div>

    </div>
  );
}

export default SeatLegend;
