import { Link } from 'react-router-dom';
import './Beauty.css';


export default function Beauty() {
  return (
    <main>
      <section className="page-hero beauty-hero" id="SanopBeauty">
        <div className="container beauty-hero-container">
          <h1>SANOP BEAUTY</h1>
          <p className="hero-description">
            SANOP Beauty delivers conscious personal care and salon services designed to protect your health with gentle, nature-inspired formulations.
          </p>
          <Link to="/contact" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Book A Consultation
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>Conscious Beauty for Healthy Lifestyles</h2>
          <p>
            Our beauty line combines safe skincare, hair care, and lifestyle services that nurture the body without harmful chemicals.
          </p>
          <p>
            We provide conscious salon experiences that support wellness and help you look and feel your best.
          </p>
        </div>
      </section>
    </main>
  );
}
