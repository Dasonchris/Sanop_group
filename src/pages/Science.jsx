import { Link } from 'react-router-dom';
import './Science.css';


export default function Science() {
  return (
    <main>
      <section className="page-hero science-hero" id="Science">
        <div className="container science-hero-container">
          <h1>Science & Innovation</h1>
          <p className="hero-description">
            SANOP blends natural wisdom with modern science to create evidence-based approaches to health, beauty, and regenerative living.
          </p>
          <Link to="/contact" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Reach Our Team
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>Nature-Inspired Research</h2>
          <p>
            Our science page highlights innovation in regenerative health systems, natural formulations, and wellness models that balance ecology with community care.
          </p>
          <p>
            We apply practical science to restore function, reduce disease risk, and deliver meaningful health outcomes.
          </p>
        </div>
      </section>
    </main>
  );
}
