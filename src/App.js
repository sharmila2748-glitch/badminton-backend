import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [message, setMessage] = useState("");

  const slots = [
    "6:00 AM - 7:00 AM",
    "7:00 AM - 8:00 AM",
    "8:00 AM - 9:00 AM",
    "5:00 PM - 6:00 PM",
    "6:00 PM - 7:00 PM",
    "7:00 PM - 8:00 PM",
  ];

  const handleBooking = () => {
    if (!selectedSlot) {
      setMessage("Please select a slot!");
      return;
    }
    if (bookedSlots.includes(selectedSlot)) {
      setMessage("This slot is already booked!");
      return;
    }

    setBookedSlots([...bookedSlots, selectedSlot]);
    setMessage(`Successfully booked: ${selectedSlot}`);
  };

  return (
    <div className="App">
      <h1>🏸 Badminton Court Booking</h1>
      <p>Select your preferred time slot below:</p>

      <div className="slots-container">
        {slots.map((slot) => (
          <button
            key={slot}
            className={`slot-btn ${
              bookedSlots.includes(slot) ? "booked" : ""
            } ${selectedSlot === slot ? "selected" : ""}`}
            onClick={() => setSelectedSlot(slot)}
            disabled={bookedSlots.includes(slot)}
          >
            {slot}
          </button>
        ))}
      </div>

      <button className="book-btn" onClick={handleBooking}>
        Book Slot
      </button>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
