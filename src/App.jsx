import Nav from "./components/Nav";
import BookingPage from "./pages/BookingPage";
import ConfirmedBooking  from  "./pages/ConfirmedBooking";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<h1>Welcome to Little Lemon!</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="/menu" element={<h1>Our Menu</h1>} />
        <Route path="/reservations" element={<BookingPage />} />
        <Route path="/order" element={<h1>Order Online</h1>} />
        <Route path="/login" element={<h1>Login</h1>} />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        
      </Routes>
      <Footer />
    </>
    
  );
}

export default App;