import "./../styles/Destinations.css";
import destinations from "../data/destinations";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

function Destinations() {
  return (
    <section id="destinations" className="destinations">

      <div className="container">

        <div
          className="text-center mb-5"
          data-aos="fade-up"
        >
          <h2 className="section-title">
            Popular Destinations
          </h2>

          <p className="section-subtitle">
            Explore the world's most loved travel destinations.
          </p>
        </div>

        <div className="row g-4">

          {destinations.map((place) => (

            <div
              className="col-lg-4 col-md-6"
              key={place.id}
              data-aos="zoom-in"
            >

              <div className="destination-card">

                <div className="destination-image">

                  <img
                    src={place.image}
                    alt={place.name}
                  />

                  <span className="rating">

                    <FaStar />

                    {place.rating}

                  </span>

                </div>

                <div className="destination-body">

                  <h4>{place.name}</h4>

                  <p>

                    <FaMapMarkerAlt />

                    {place.country}

                  </p>

                  <div className="d-flex justify-content-between align-items-center mt-3">

                    <h5>{place.price}</h5>

                    <button className="btn explore-btn">
                      Explore
                    </button>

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

export default Destinations;