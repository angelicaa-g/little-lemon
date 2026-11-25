// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import BookingForm from "./components/BookingForm";
import "@testing-library/jest-dom/vitest";
import { initializeTimes, updateTimes } from "./pages/BookingPage";


test("Displays the Choose date label", () => {
  render(<BookingForm availableTimes={[]} />);
  const label = screen.getByText("Choose date");

  expect(label).toBeInTheDocument();
});

test("initializeTimes returns the correct times", () => {
  expect(initializeTimes()).toEqual([
    "17:00", "18:00", "19:00",
    "20:00", "21:00", "22:00"
  ]);
});

test("updateTimes returns the same times", () => {
  const times = ["17:00", "18:00"];

  expect(updateTimes(times, "2026-11-25")).toEqual(times);
});