import "./../styles/Testimonials.css";
import testimonials from "../data/testimonials";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">

      <div className="container">

        <div className="text-center mb-5" data-aos="fade-up">

          <h2 className="section-title">
            What Our Travelers Say
          </h2>

          <p className="section-subtitle">
            Thousands of happy travelers trust Roamify for unforgettable journeys.
          </p>

        </div>

        <div className="row g-4">

          {testimonials.map((item) => (

            <div
              className="col-lg-4 col-md-6"
              key={item.id}
              data-aos="zoom-in"
            >

              <div className="testimonial-card">

                <FaQuoteLeft className="quote-icon" />

                <div className="stars">

                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />

                </div>

                <p className="review">
                  {item.review}
                </p>

                <div className="user">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div>

                    <h5>{item.name}</h5>

                    <span>{item.country}</span>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;