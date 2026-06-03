import { Link } from 'react-router-dom';
import './News.css';


export default function News() {
  return (
    <main>
      <section className="page-hero news-hero" id="Newsroom">
        <div className="container news-hero-container">
          <h1>Newsroom</h1>
          <p className="hero-description">
            Stay updated with the latest stories, announcements, and breakthroughs from SANOP Group.
          </p>
          <Link to="/contact" className="alefox-btn">
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            <span className="alefox-btn__item"></span>
            Contact PR
          </Link>
        </div>
      </section>
      <section className="page-content">
        <div className="container">
          <h2>Latest Updates</h2>
          <p>
            Explore news on regenerative health, our community initiatives, product launches, and SANOP’s growing ecosystem across Africa.
          </p>
          <p>
            This page will be updated regularly with new stories and announcements.
          </p>
        </div>
      </section>
    </main>
  );
}
