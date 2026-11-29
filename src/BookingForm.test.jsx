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

test("initializeTimes returns API times", () => {
  const mockTimes = ["17:00", "18:00"];

  window.fetchAPI = () => mockTimes;

  expect(initializeTimes()).toEqual(mockTimes);
});

test("updateTimes returns the same times", () => {
  const times = ["17:00", "18:00"];

  expect(updateTimes(times, "2026-11-25")).toEqual(times);
});

test("Date input is required", () => {
  render(<BookingForm availableTimes={[]} />);

  const date = screen.getByLabelText("Choose date");

  expect(date).toBeRequired();
  expect(date).toHaveAttribute("type", "date");
  expect(date).toHaveAttribute("min", new Date().toLocaleDateString("en-CA"));
});

test("Time input is required", () => {
  render(<BookingForm availableTimes={[]} />);

  const time = screen.getByLabelText("Choose time");

  expect(time).toBeRequired();
});

test("Guests input has correct validation", () => {
  render(<BookingForm availableTimes={[]} />);

  const guests = screen.getByLabelText("Number of guests");

  expect(guests).toBeRequired();
  expect(guests).toHaveAttribute("type", "number");
  expect(guests).toHaveAttribute("min", "1");
  expect(guests).toHaveAttribute("max", "10");
});

test("Occasion is optional", () => {
  render(<BookingForm availableTimes={[]} />);

  const occasion = screen.getByLabelText("Occasion");

  expect(occasion).not.toBeRequired();
});