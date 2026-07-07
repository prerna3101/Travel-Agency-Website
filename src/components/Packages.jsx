import "./../styles/Packages.css";
import packages from "../data/packages";

import {
  FaPlane,
  FaHotel,
  FaUtensils,
  FaBus,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";

function Packages() {
  return (
    <section className="packages" id="packages">

      <div className="container">

        <div className="text-center mb-5" data-aos="fade-up">

          <h2 className="section-title">
            Holiday Packages
          </h2>

          <p className="section-subtitle">
            Handpicked travel experiences with everything included.
          </p>

        </div>

        <div className="row g-4">

          {packages.map((item) => (

            <div
              className="col-lg-4 col-md-6"
              key={item.id}
              data-aos="fade-up"
            >

              <div className="package-card">

                {item.featured && (
                  <span className="featured-badge">
                    Best Seller
                  </span>
                )}

                <img src={item.image} alt={item.title} />

                <div className="package-content">

                  <h3>{item.title}</h3>

                  <div className="package-info">

                    <span>
                      <FaCalendarAlt />
                      {item.duration}
                    </span>

                    <span>
                      <FaUsers />
                      {item.people}
                    </span>

                  </div>

                  <ul>

                    <li>
                      <FaPlane />
                      Flight Included
                    </li>

                    <li>
                      <FaHotel />
                      Luxury Hotel
                    </li>

                    <li>
                      <FaUtensils />
                      Daily Meals
                    </li>

                    <li>
                      <FaBus />
                      Local Transport
                    </li>

                  </ul>

                  <div className="package-footer">

                    <h4>{item.price}</h4>

                    <button className="btn package-btn">
                      Book Package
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

export default Packages;