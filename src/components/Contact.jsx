import "./../styles/Contact.css";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="container">

        <div className="text-center mb-5" data-aos="fade-up">

          <h2 className="section-title">
            Get In Touch
          </h2>

          <p className="section-subtitle">
            We'd love to help you plan your next unforgettable journey.
          </p>

        </div>

        <div className="row g-5 align-items-center">

          {/* Contact Details */}

          <div
            className="col-lg-5"
            data-aos="fade-right"
          >

            <div className="contact-card">

              <div className="contact-item">

                <FaMapMarkerAlt />

                <div>

                  <h5>Office</h5>

                  <p>
                    123 Ocean Drive,
                    <br />
                    Mumbai, Maharashtra
                  </p>

                </div>

              </div>

              <div className="contact-item">

                <FaPhoneAlt />

                <div>

                  <h5>Phone</h5>

                  <p>+91 98765 43210</p>

                </div>

              </div>

              <div className="contact-item">

                <FaEnvelope />

                <div>

                  <h5>Email</h5>

                  <p>hello@roamify.com</p>

                </div>

              </div>

              <div className="contact-item">

                <FaClock />

                <div>

                  <h5>Working Hours</h5>

                  <p>Mon - Sat : 9:00 AM - 7:00 PM</p>

                </div>

              </div>

              <div className="social-icons">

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

          </div>

          {/* Google Map */}

          <div
            className="col-lg-7"
            data-aos="fade-left"
          >

            <div className="map-container">

              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Mumbai&output=embed"
                loading="lazy"
              ></iframe>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;