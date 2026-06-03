import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <main>
      <section className="main-slider-three" id="home">
        <div className="main-slider-three__carousel alefox-owl__carousel owl-carousel" data-owl-options='{"loop": true, "animateOut": "fadeOut", "animateIn": "fadeIn", "items": 1, "autoplay": true, "autoplayTimeout": 7000, "smartSpeed": 1000, "nav": false, "navText": ["<span class=\"icon-left-arrow\"></span>","<span class=\"icon-right-arrow\"></span>"], "dots": true, "margin": 0}'>
          <div className="item">
            <div className="main-slider-three__item">
              <div className="main-slider-three__bg hero-background-slider">
                <div className="main-slider-three__bg__color"></div>
              </div>
              <div className="container">
                <div className="main-slider-three__content text-center home-slider-content">
                  <p className="main-slider-three__sub-title"></p>
                  <h2 className="main-slider-three__title home-slider-title">
                    Building a healthier Africa, naturally
                  </h2>
                  <div className="main-slider-three__text">
                    <p className="main-slider-three__text__one home-slider-text-left">
                      Sanop Group is leading a regenerative health ecosystem that addresses the root causes of diseases by transforming the way we grow food, how beauty is natured, and how health is restored— guided by nature and science.
                    </p>
                  </div>
                  <div className="main-slider-three__btn">
                    <Link to="/about#AboutUs" className="alefox-btn button-small">
                      <span className="alefox-btn__item"></span>
                      <span className="alefox-btn__item"></span>
                      <span className="alefox-btn__item"></span>
                      <span className="alefox-btn__item"></span>
                      Explore Our Ecosystem
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-three" id="services">
        <div className="service-three__bg service-bg-shape"></div>
        <div className="container">
          <div className="sec-title">
            <h3 className="home-sec-title">
              About Us
            </h3>
            <h5 className="content_quote home-quote">
              We are a health-focused holding company uniting regenerative organic farming, conscious beauty, and personalised, nature-based living and healthcare into one holistic ecosystem.
            </h5>
            <h5 className="content_quote home-quote">
              We empower communities across Ghana and beyond to prevent disease, restore vitality, and live in harmony with nature, while creating scalable, sustainable impact across Africa’s health economy.
            </h5>
            <div>
              <Link to="/about#AboutUs" className="fa fa-arrow-circle-right readmore-link">
                Read More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="service-three service-offset" id="service-three__bg">
        <div className="service-three__bg service-resources-bg"></div>
        <div className="container">
          <div className="sec-title text-center">
            <h1 className="tagline tagline-white">
              Our Regenerative Ecosystem
            </h1>
            <br />
            <h5 className="tagline-white">
              Together, our ventures form a unified way of life centered on healing, prevention, and sustainability.
            </h5>
          </div>
          <div className="service-three__grid">
            <div className="service-three__item">
              <div className="service-three__item__content">
                <h3 className="service-three__item__title mt-50">
                  <Link to="/organics">SANOP<br /> ORGANIC HARVEST</Link>
                </h3>
                <h3 className="service-three__item__text text-center">
                  <br />(Regenerative Organic Farming)
                  <br />
                </h3>
                <h3 className="service-three__item__text text-left">
                  Growing nutrient-dense, chemical-free food and livestock through regenerative agriculture that heals both people and planet.
                </h3>
              </div>
              <Link to="/organics" className="btn btn-primary btn-explore mt-20">
                Explore
              </Link>
            </div>
            <div className="service-three__item">
              <div className="service-three__item__content">
                <h3 className="service-three__item__title mt-50">
                  <Link to="/beauty">SANOP BEAUTY</Link>
                </h3>
                <h3 className="service-three__item__text text-center">
                  <br /><br /> (Conscious Beauty & Lifestyle)
                  <br /><br />
                </h3>
                <h3 className="service-three__item__text text-left">
                  Offering safe personal care products including hair care, and skincare while providing expert salon and barbering services that prioritize your health.
                </h3>
              </div>
              <Link to="/beauty" className="btn btn-primary btn-explore mt-neg5">
                Explore
              </Link>
            </div>
            <div className="service-three__item">
              <div className="service-three__item__content">
                <h3 className="service-three__item__title mt-50">
                  <Link to="/living">SANOP<br /> REGENERATIVE LIVING</Link>
                </h3>
                <h3 className="service-three__item__text text-center">
                  (Nature-Based Resort & Regenerative Healthcare center)
                  <br /><br />
                </h3>
                <h3 className="service-three__item__text text-left">
                  Providing nature-based hospitality and personalized healing through organic nutrition, nature therapy, and evidence-based care.
                </h3>
              </div>
              <Link to="/living" className="btn btn-primary btn-explore mt-35">
                Explore
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="certification">
        <div className="certification-text">
          <h3>What is Regenerative Health</h3>
          <p className="cert-text-left">
            Regenerative Health is an ecosystem of regenerative health. Sanop brings together three interconnected ventures to create a holistic approach to wellness, from the soil to the soul. <a href="#" className="fa fa-arrow-circle-right readmore-link"> Read More </a>
          </p>
        </div>
        <img src="assets/images/backgrounds/farm5.jpg" alt="poultry" />
      </section>

      <section className="certification">
        <div className="certification-text">
          <h3>Impact & Innovation</h3>
          <p className="cert-text-left">
            Our approach goes beyond sustainability. It is about rebuilding the systems that sustain health for generations. From restoring soil fertility and advancing regenerative organic farming to creating safe personal care solutions and pioneering nature-based healthcare models, we are shaping a future where nature and science work in harmony to build a healthier Africa. <a href="#" className="fa fa-arrow-circle-right readmore-link"> Read More </a>
          </p>
        </div>
        <img src="assets/images/backgrounds/comp.jpg" alt="poultry" />
      </section>

      <section className="newsroom" id="news">
        <h2 className="news-title">Newsroom</h2>
        <div className="news-carousel">
          <div className="news-track">
            <article className="news-card">
              <img src="assets/images/backgrounds/news1.jpg" alt="News 1" />
              <div className="news-content">
                <h3>Sanop Group Launches New Organic Wellness Initiative</h3>
                <p>Sanop expands its commitment to natural healthcare with a brand-new organic wellness project...</p>
                <a href="#" className="read">Read More</a>
              </div>
            </article>
            <article className="news-card">
              <img src="assets/images/backgrounds/news2.jpg" alt="News 2" />
              <div className="news-content">
                <h3>Breakthrough in Regenerative Living Research</h3>
                <p>Our research division has uncovered new insights into natural regenerative healing...</p>
                <a href="#" className="read">Read More</a>
              </div>
            </article>
            <article className="news-card">
              <img src="assets/images/backgrounds/news2.jpg" alt="News 3" />
              <div className="news-content">
                <h3>New Partnerships to Expand Wellness Access</h3>
                <p>Sanop partners with top wellness providers to expand holistic care across Africa...</p>
                <a href="#" className="read">Read More</a>
              </div>
            </article>
            <article className="news-card">
              <img src="assets/images/backgrounds/news1.jpg" alt="News 1" />
              <div className="news-content">
                <h3>Sanop Group Launches New Organic Wellness Initiative</h3>
                <p>Sanop expands its commitment to natural healthcare with a brand-new organic wellness project...</p>
                <a href="#" className="read">Read More</a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
