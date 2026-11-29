import Nav from "./components/Nav";
import BookingPage from "./pages/BookingPage";
import ConfirmedBooking  from  "./pages/ConfirmedBooking";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Home from "./pages/Home";
function App() {
  return (
    <>
      <Nav />

      <main>
         <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reservations" element={<BookingPage />} />
        <Route path="/order" element={<h1>Order Online</h1>} />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
   

      </main>

        <Footer />
    </>
    
  );
}

export default App;