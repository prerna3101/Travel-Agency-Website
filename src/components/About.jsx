import "./../styles/About.css";
import {
  FaGlobeAsia,
  FaHeadset,
  FaSuitcaseRolling,
  FaAward,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">

      <div className="container">

        <div className="row align-items-center g-5">

          {/* Image */}

          <div className="col-lg-6" data-aos="fade-right">

            <div className="about-image">

              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                alt="Travel"
              />

            </div>

          </div>

          {/* Content */}

          <div className="col-lg-6" data-aos="fade-left">

            <span className="about-tag">
              ABOUT ROAMIFY
            </span>

            <h2 className="section-title mt-3">
              Creating Memorable Travel Experiences Around the World
            </h2>

            <p className="about-text">

              At <strong>Roamify</strong>, we believe every journey should
              become a lifelong memory. From tropical beaches and mountain
              escapes to cultural adventures and luxury vacations, we design
              travel experiences that are safe, affordable, and unforgettable.

            </p>

            <div className="row mt-4">

              <div className="col-6">

                <div className="feature">

                  <FaGlobeAsia />

                  <div>

                    <h6>150+ Destinations</h6>

                    <small>Worldwide Tours</small>

                  </div>

                </div>

              </div>

              <div className="col-6">

                <div className="feature">

                  <FaSuitcaseRolling />

                  <div>

                    <h6>Custom Packages</h6>

                    <small>Designed for You</small>

                  </div>

                </div>

              </div>

              <div className="col-6 mt-4">

                <div className="feature">

                  <FaHeadset />

                  <div>

                    <h6>24/7 Support</h6>

                    <small>Always Available</small>

                  </div>

                </div>

              </div>

              <div className="col-6 mt-4">

                <div className="feature">

                  <FaAward />

                  <div>

                    <h6>Best Service</h6>

                    <small>Trusted by Thousands</small>

                  </div>

                </div>

              </div>

            </div>

            <a href="#booking" className="btn about-btn mt-4">

              Start Your Journey

            </a>

          </div>

        </div>

      </div>
      <div
  className="row text-center mt-5"
  data-aos="fade-up"
>

  <div className="col-6 col-lg-3">

    <div className="counter-box">

      <h2>10+</h2>

      <p>Years Experience</p>

    </div>

  </div>

  <div className="col-6 col-lg-3">

    <div className="counter-box">

      <h2>10K+</h2>

      <p>Happy Travelers</p>

    </div>

  </div>

  <div className="col-6 col-lg-3 mt-4 mt-lg-0">

    <div className="counter-box">

      <h2>50+</h2>

      <p>Countries</p>

    </div>

  </div>

  <div className="col-6 col-lg-3 mt-4 mt-lg-0">

    <div className="counter-box">

      <h2>4.9★</h2>

      <p>Average Rating</p>

    </div>

  </div>

</div>

    </section>
  );
}

export default About;