import { Link } from "react-router-dom";
import greekSalad from "../assets/greek-salad.jpg";
import pastaPomodoro from "../assets/pasta-pomodoro.jpg";
import tiramisu from "../assets/tiramisu.jpg";
function Home() {
  return (
    <div>
      <h1>A Taste of the Mediterranean</h1>
      <p>
        Fresh ingredients. Timeless recipes. Authentic Mediterranean flavors.
      </p>

      <Link to="/reservations" className="about-btn">
        Reserve a Table
      </Link>

      <section className="home-favorites">
        <h2>Our Favorites</h2>

        <div className="favorites-grid">
          <div>
            <img src={greekSalad} alt="Greek salad" />
            <h3>Greek Salad</h3>
            <p>$12.99</p>
          </div>

          <div>
            <img src={pastaPomodoro} alt="Pasta Pomodoro" />
            <h3>Pasta Pomodoro</h3>
            <p>$17.99</p>
          </div>

          <div>
            <img src={tiramisu} alt="Tiramisu" />
            <h3>Tiramisu</h3>
            <p>$9.99</p>
          </div>
        </div>

        <Link to="/menu" className="about-btn">
          Explore Menu →
        </Link>
      </section>
    </div>
  );
}
export default Home;
