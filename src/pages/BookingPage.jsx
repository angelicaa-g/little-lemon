import { useReducer } from "react";
import BookingForm from "../components/BookingForm";

export function initializeTimes() {
    return fetchAPI(new Date())
}

export function updateTimes(state, date) {
   return fetchAPI(new Date(date));
}

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes
  );

  return (
    <>
      <h1>Reserve a Table</h1>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </>
  );
}

export default BookingPage;