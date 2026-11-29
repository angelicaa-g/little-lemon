import { useReducer } from "react";
import { useNavigate } from "react-router-dom";
import BookingForm from "../components/BookingForm";

export function initializeTimes() {
  return fetchAPI(new Date());
}

export function updateTimes(state, date) {
  return fetchAPI(new Date(date));
}

function BookingPage() {
  const navigate = useNavigate();

  function submitForm(formData) {
    if (submitAPI(formData)) {
      navigate("/confirmed");
    }
  }

  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes,
  );

  return (
    <>
      <h1 className="booking-title">Reserve a Table</h1>
      <p className="reservation-description">
        An authentic Mediterranean dining experience awaits.
      </p>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </>
  );
}

export default BookingPage;
