import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="main-footer background-black">
      <div className="main-footer__bg background-black"></div>
      <div className="main-footer__top">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-xl-4">
              <div className="footer-widget footer-widget--about">
                <ul className="list-unstyled footer-widget__info">
                  <h2 className="footer-widget__title">Get in Touch</h2>
                  <li>
                    <span className="footer-widget__info__icon"><i className="icofont-email"></i></span>
                    <i className="fa fa-email"></i>
                    <a href="mailto:info@sanopgroup.com">info@sanopgroup.com</a>
                  </li>
                  <li>
                    <span className="footer-widget__info__icon"><i className="icofont-phone"></i></span>
                    <a href="tel:+233206053309">Call Us : +233 (020) 605 3309</a>
                  </li>
                  <li>
                    <span className="footer-widget__info__icon"><i className="icofont-location-pin"></i></span>
                    Ho, Volta Region, Ghana.
                  </li>
                </ul>
                <h2 className="footer-widget__title">Follow Us</h2>
                <div className="footer-widget__social">
                  <a href="https://www.facebook.com/share/1Ed5rKwDi8/">
                    <i className="fab fa-facebook-f" aria-hidden="true"></i>
                    <span className="sr-only">Facebook</span>
                  </a>
                  <a href="https://pinterest.com">
                    <i className="fab fa-pinterest-p" aria-hidden="true"></i>
                    <span className="sr-only">Pinterest</span>
                  </a>
                  <a href="https://vm.tiktok.com/ZMHnNerxDqoac-qj4Ad/">
                    <i className="fab fa-tiktok" aria-hidden="true"></i>
                    <span className="sr-only">Tiktok</span>
                  </a>
                  <a href="https://www.linkedin.com/company/sanop-group/">
                    <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                    <span className="sr-only">Linkedin</span>
                  </a>
                  <a href="https://x.com/SanopGroupgh?t=kU1R1gDIE64OroQY9NeHJQ&s=08">
                    <i className="fab fa-twitter" aria-hidden="true"></i>
                    <span className="sr-only">Twitter</span>
                  </a>
                  <a href="https://www.instagram.com/sanoporganic?utm_source=qr&igsh=MXVuZHl0M2R1bmNtNg==">
                    <i className="fab fa-instagram" aria-hidden="true"></i>
                    <span className="sr-only">Instagram</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
              <div className="footer-widget footer-widget--links">
                <h2 className="footer-widget__title">Quick Links</h2>
                <ul className="list-unstyled footer-widget__links">
                  <li><Link to="/news">News</Link></li>
                  <li><Link to="/team">Our Team</Link></li>
                  <li><Link to="/about">FAQs</Link></li>
                  <li><Link to="/contact">Contact Us</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-xl-2">
              <div className="footer-widget footer-widget--links footer-widget--links-two">
                <h2 className="footer-widget__title">Company & Legal</h2>
                <ul className="list-unstyled footer-widget__links">
                  <li><Link to="/about">Our Story</Link></li>
                  <li><Link to="/organics">Companies</Link></li>
                  <li><Link to="/about">Privacy Policy</Link></li>
                  <li><Link to="/about">Terms Of Use</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
              <div className="footer-widget footer-widget--blog">
                <h5 className="footer-widget__title">Recent Posts</h5>
                <ul className="list-unstyled footer-widget__post">
                  <li>
                    <img src="assets/images/backgrounds/photo_3_2025-08-12_01-14-40.jpg" alt="sanop" />
                    <span className="footer-widget__post__date">10 Nov 2025</span>
                    <h6 className="footer-widget__post__title"><a href="#">Introductory Message</a></h6>
                  </li>
                  <li>
                    <img src="assets/images/backgrounds/photo_7_2025-08-12_01-14-40.jpg" alt="sanop" />
                    <span className="footer-widget__post__date">24 Nov 2025</span>
                    <h6 className="footer-widget__post__title"><a href="#">Our Journey</a></h6>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="main-footer__bottom">
        <div className="container">
          <div className="main-footer__bottom__inner">
            <p className="main-footer__copyright">
              &copy; {new Date().getFullYear()} SANOP GROUP OF COMPANIES LTD. <br />All Right Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
