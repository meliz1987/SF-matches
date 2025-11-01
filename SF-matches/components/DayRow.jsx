import React from "react";

const DayRow = ({ day, onPlayedChange }) => {
  const handleChange = (e) => {
    const value = Number(e.target.value);
    onPlayedChange(day.id, value);
  };

  const date = new Date(day.date);
  const formatted = date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
  });

  return (
    <div
      className={`d-flex justify-content-between align-items-center border rounded p-2 mb-2 ${
        day.done ? "bg-success-subtle" : "bg-light"
      }`}
    >
      <div style={{ width: "80px" }}>{formatted}</div>
      <div className="flex-grow-1 text-center">
        🎯 Meta: {day.target} &nbsp; | &nbsp;
        Jugados:{" "}
        <input
          type="number"
          value={day.played}
          min="0"
          onChange={handleChange}
          style={{ width: "60px", textAlign: "center" }}
        />
      </div>
      <div style={{ width: "40px", textAlign: "center" }}>
        {day.done ? "✅" : "❌"}
      </div>
    </div>
  );
};

export default DayRow;
