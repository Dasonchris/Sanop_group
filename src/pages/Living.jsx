import { Link } from 'react-router-dom';
import './Living.css';


export default function Living() {
  return (
    <main>
      <section className="page-hero living-hero" id="SanopRegenerativeLiving">
        <div className="container living-hero-container">
          <h1>SANOP REGENERATIVE LIVING</h1>
          <p className="hero-description">
            SANOP Regenerative Living offers nature-based hospitality and wellness programs that restore vitality through organic nutrition and healing practices.
          </p>
          <Link to="/contact" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Plan A Visit
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>Nature-based Wellness & Regenerative Retreats</h2>
          <p>
            Experience a lifestyle focused on healing, prevention, and sustainability through tailored health retreats and regenerative living programs.
          </p>
          <p>
            We blend hospitality with evidence-based natural care to support restoration of body and mind.
          </p>
        </div>
      </section>
    </main>
  );
}
