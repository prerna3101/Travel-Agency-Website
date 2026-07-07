import "./../styles/Hero.css";
import { FaArrowDown } from "react-icons/fa";

function Hero() {

  return (

    <section className="hero" id="hero">

      <div className="container">

        <div className="row align-items-center">

          {/* Left */}

          <div
            className="col-lg-6 hero-content"
            data-aos="fade-right"
          >

            <h1>

              Discover Your Next

              <br />

              <span>Dream Destination</span>

            </h1>

            <p>

              Experience unforgettable journeys, breathtaking landscapes,
              and carefully crafted travel packages designed for every
              explorer.

            </p>

            <div className="d-flex flex-wrap gap-3">

              <a
                  href="#destinations"
                  className="hero-btn btn-primary-custom"
              >
                  🧭 Explore Tours
              </a>

              <a
                  href="#booking"
                  className="hero-btn btn-outline-custom"
              >
                  ✈️ Plan My Trip
              </a>

            </div>

          </div>

          {/* Right */}

          <div
            className="col-lg-6 stats-row mt-5 mt-lg-0"
            data-aos="fade-left"
          >

            <div className="row g-4">

              <div className="col-6">

                <div className="stats-card">

                  <h2>150+</h2>

                  <p>Destinations</p>

                </div>

              </div>

              <div className="col-6">

                <div className="stats-card">

                  <h2>10K+</h2>

                  <p>Happy Travelers</p>

                </div>

              </div>

              <div className="col-6">

                <div className="stats-card">

                  <h2>50+</h2>

                  <p>Countries</p>

                </div>

              </div>

              <div className="col-6">

                <div className="stats-card">

                  <h2>4.9★</h2>

                  <p>Customer Rating</p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="scroll-down">

        <FaArrowDown />

      </div>

      <svg
        className="hero-wave"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#F8FAFC"
          d="M0,224L60,208C120,192,240,160,360,170.7C480,181,600,235,720,245.3C840,256,960,224,1080,186.7C1200,149,1320,107,1380,85.3L1440,64L1440,320L0,320Z"
        />
      </svg>

    </section>

  );

}

export default Hero;