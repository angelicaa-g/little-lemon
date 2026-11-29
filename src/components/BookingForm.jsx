import { useState } from "react";

function BookingForm({ availableTimes, dispatch , submitForm }) {
  const [date, setDate] = useState(""); //sets date
  const [time, setTime] = useState(""); //sets time
  const [guests, setGuests] = useState(1); //initally 1 guest
  const [occasion, setOccasion] = useState("Birthday"); //default occasion

  const today = new Date().toLocaleDateString("en-CA");
  const isValid = date && time && guests >= 1 && guests <= 10;

  function handleSubmit(e) {
  e.preventDefault();

  const formData = {
    date,
    time,
    guests,
    occasion
  };

  submitForm(formData);
}

  return (

    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        value={date}
        min={today}
        onChange={(e) => {
  setDate(e.target.value);
  dispatch(e.target.value);
}}
        required
      />

      <label htmlFor="res-time">Choose time</label>
      <select
        id="res-time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        required
      >
        <option value="">Select a time</option>
        {availableTimes.map((slot) => (
          <option key={slot} value={slot}>
            {slot}
          </option>
        ))}
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
        required
      />

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
      >
        <option value="Birthday">Birthday</option>
        <option value="Anniversary">Anniversary</option>
        <option value="Date Night">Date Night</option>
        <option value="Graduation">Graduation</option>
        <option value="Business Dinner">Business Dinner</option>
        <option value="Other">Other</option>
      </select>

      <input className="reserveBtn" type="submit" value="Make Your Reservation" disabled={!isValid}/>
    </form>
  );
}

export default BookingForm;
