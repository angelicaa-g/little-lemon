import { Link } from "react-router-dom";
function About() {
  return (
    <>
      <h1>About Us</h1>

      <section className="about-section">
        <h2>Fresh Mediterranean Flavors in Los Angeles</h2>

        <p>
          Little Lemon is a family-owned Mediterranean restaurant located in Los
          Angeles, California. We combine traditional Mediterranean recipes with
          fresh, locally sourced ingredients to create flavorful dishes. Whether
          you're joining us for a casual lunch or a special dinner, our goal is
          to make every visit memorable.
        </p>
      </section>

      <section className="about-food">
        <h2>Made Fresh, Every Day</h2>

        <p>
          From Mediterranean classics to seasonal favorites, our menu focuses on
          fresh ingredients and simple, flavorful dishes.
        </p>

        <Link to="/menu" className="about-btn">
          Explore Menu →
        </Link>
      </section>

      <section className="about-visit">
        <h2>Visit Us</h2>

        <p>Los Angeles, California.</p>

        <p>
          Join us for fresh Mediterranean food in a relaxed and welcoming
          atmosphere.
        </p>

        <Link to="/reservations" className="about-btn">
          Reserve a Table
        </Link>
      </section>
    </>
  );
}
export default About;
