import './About.css';

export default function About() {
  return (
    <main>
      <section className="about-page" id="AboutUs">
        <div className="container">
          <h1>About SANOP GROUP</h1>
          <p>
            SANOP Group is focused on regenerative health through three ecosystem pillars: organic farming, conscious beauty, and personalised nature-driven living.
          </p>
          <p>
            Our mission is to restore health, prevent disease, and create sustainable impact across Ghana and Africa by aligning modern science with nature.
          </p>
          <div className="solution-section">
            <h2>How We Work</h2>
            <div className="solution-container">
              <div className="solution-box problem">
                <h3>Problem</h3>
                <div className="point">
                  <strong>Root cause focus</strong>
                  We address the underlying drivers of poor health instead of masking symptoms.
                </div>
                <div className="point">
                  <strong>Natural systems</strong>
                  Sustainable farming and natural formulations support long-term well-being.
                </div>
              </div>
              <div className="solution-box solution">
                <h3>Solution</h3>
                <div className="point">
                  <strong>Regenerative agriculture</strong>
                  We grow food in a way that restores soil, biodiversity, and community health.
                </div>
                <div className="point">
                  <strong>Nature-based beauty</strong>
                  Our beauty line is designed to support the skin and body using plant-powered formulas.
                </div>
              </div>
            </div>
            <div className="buttons">
              <a href="mailto:info@sanopgroup.com" className="btn-dark">
                Email Us
              </a>
              <a href="tel:+233206053309" className="btn-green">
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
