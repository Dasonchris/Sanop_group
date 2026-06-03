import { Link } from 'react-router-dom';
import './Team.css';


export default function Team() {
  return (
    <main>
      <section className="page-hero team-hero" id="Team">
        <div className="container team-hero-container">
          <h1>Our Team</h1>
          <p className="hero-description">
            Meet the people leading SANOP Group’s regenerative health mission across farms, wellness, and innovation.
          </p>
          <Link to="/about" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Learn More
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>People Behind SANOP</h2>
          <p>
            Our team combines expertise in agriculture, beauty, hospitality, and healthcare to deliver an integrated ecosystem of wellbeing.
          </p>
          <p>
            Together, we are building a future where nature-led solutions restore community health and resilience.
          </p>
        </div>
      </section>
    </main>
  );
}
