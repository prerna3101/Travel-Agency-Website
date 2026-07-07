import "./../styles/Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPaperPlane,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="container">

        <div className="row gy-5">

          {/* Company */}

          <div className="col-lg-4">

            <h2 className="footer-logo">
              Roamify
            </h2>

            <p className="footer-text">

              Discover breathtaking destinations, unforgettable adventures,
              and personalized travel experiences. Roamify helps you explore
              the world with confidence and comfort.

            </p>

            <div className="footer-social">

              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div className="col-lg-2 col-md-6">

            <h5>Quick Links</h5>

            <ul>

              <li><a href="#hero">Home</a></li>
              <li><a href="#destinations">Destinations</a></li>
              <li><a href="#packages">Packages</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#booking">Booking</a></li>

            </ul>

          </div>

          {/* Popular Destinations */}

          <div className="col-lg-3 col-md-6">

            <h5>Top Destinations</h5>

            <ul>

              <li>Bali</li>
              <li>Paris</li>
              <li>Dubai</li>
              <li>Maldives</li>
              <li>Switzerland</li>

            </ul>

          </div>

          {/* Newsletter */}

          <div className="col-lg-3">

            <h5>Newsletter</h5>

            <p>

              Subscribe to receive travel deals,
              offers and latest updates.

            </p>

            <form className="newsletter">

              <input
                type="email"
                placeholder="Enter your email"
              />

              <button>

                <FaPaperPlane />

              </button>

            </form>

          </div>

        </div>

        <hr />

        <div className="copyright">

          <p>

            © {year} Roamify. All Rights Reserved.

          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;