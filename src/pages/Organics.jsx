import { Link } from 'react-router-dom';
import './Organics.css';


export default function Organics() {
  return (
    <main>
      <section className="page-hero organics-hero" id="OrganicHarvest">
        <div className="container organics-hero-container">
          <h1>SANOP ORGANIC HARVEST</h1>
          <p className="hero-description">
            Sanop Organic Harvest is our regenerative organic farming venture, growing nutrient-dense food and livestock without chemical inputs.
          </p>
          <Link to="/contact" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Get In Touch
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>Regenerative Farming That Restores Health</h2>
          <p>
            Our regenerative farming systems improve soil fertility, protect biodiversity, and deliver chemical-free food that supports community wellbeing.
          </p>
          <p>
            From vegetable plots to livestock, we build closed-loop solutions that nourish families while restoring the land.
          </p>
        </div>
      </section>
    </main>
  );
}
