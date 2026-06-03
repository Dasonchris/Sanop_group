import { Link } from 'react-router-dom';
import './Shop.css';


export default function Shop() {
  return (
    <main>
      <section className="page-hero shop-hero" id="OnlineShop">
        <div className="container shop-hero-container">
          <h1>Online Shop</h1>
          <p className="hero-description">
            Browse our curated selection of SANOP products for health, beauty, and regenerative living.
          </p>
          <Link to="/contact" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Shop Now
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>Shop SANOP Products</h2>
          <p>
            Our online shop is coming soon. In the meantime, please contact us to inquire about product availability and wholesale opportunities.
          </p>
          <p>
            We are building a seamless purchasing experience for natural care, organic produce, and wellness offerings.
          </p>
        </div>
      </section>
    </main>
  );
}
