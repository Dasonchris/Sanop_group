import './Contact.css';

export default function Contact() {
  return (
    <main>
      <section className="contact-two" id="ContactUs">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-xl-5">
              <div className="sec-title text-center">
                <h6 className="sec-title__tagline bw-split-in-right">Contact Us</h6>
              </div>
              <form className="contact-two__form contact-form-validated form-one">
                <div className="form-one__group">
                  <div className="form-one__control form-one__control--full">
                    <input type="text" name="name" placeholder="Name" />
                  </div>
                  <div className="form-one__control form-one__control--full">
                    <input type="email" name="email" placeholder="Email" />
                  </div>
                  <div className="form-one__control form-one__control--full">
                    <input type="text" name="address" placeholder="Address" />
                  </div>
                  <div className="form-one__control form-one__control--full">
                    <input type="text" name="phone" placeholder="Phone" />
                  </div>
                  <div className="form-one__control form-one__control--full">
                    <button type="submit" className="alefox-btn">
                      <span className="alefox-btn__item"></span>
                      <span className="alefox-btn__item"></span>
                      <span className="alefox-btn__item"></span>
                      <span className="alefox-btn__item"></span>
                      Send Request
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-md-6 col-xl-7 d-flex align-items-center">
              <ul className="contact-two__list contact-list">
                <li className="contact-two__item">
                  <div className="contact-two__item__icon"><span className="icon-phone-call"></span></div>
                  <div className="contact-two__item__content">
                    <h3 className="contact-two__item__title">Call Us</h3>
                    <p className="contact-two__item__text">
                      <a href="tel:+233206053309">+233 (020) 605 3309</a>
                    </p>
                  </div>
                </li>
                <li className="contact-two__item">
                  <div className="contact-two__item__icon"><span className="icon-email"></span></div>
                  <div className="contact-two__item__content">
                    <h3 className="contact-two__item__title">Message Us</h3>
                    <p className="contact-two__item__text">
                      <a href="mailto:info@sanopgroup.com">info@sanopgroup.com</a>
                    </p>
                  </div>
                </li>
                <li className="contact-two__item">
                  <div className="contact-two__item__icon"><span className="icon-location"></span></div>
                  <div className="contact-two__item__content">
                    <h3 className="contact-two__item__title">Location</h3>
                    <p className="contact-two__item__text">HO, VOLTA REGION, GHANA</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
