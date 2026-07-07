import { useState } from "react";
import "./../styles/BookingForm.css";

function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    travelers: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim())
      newErrors.name = "Name is required.";

    if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email.";

    if (!/^[0-9]{10}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit phone number.";

    if (!form.destination)
      newErrors.destination = "Please choose a destination.";

    if (!form.date)
      newErrors.date = "Please select a travel date.";

    if (!form.travelers)
      newErrors.travelers = "Enter number of travelers.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setSuccess("🎉 Booking request submitted successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        destination: "",
        date: "",
        travelers: "",
        message: "",
      });

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    }
  };

  return (
    <section id="booking" className="booking">

      <div className="container">

        <div className="row justify-content-center">

          <div
            className="col-lg-8"
            data-aos="fade-up"
          >

            <div className="booking-card">

              <h2 className="section-title text-center">
                Book Your Dream Trip
              </h2>

              <p className="section-subtitle text-center mb-4">
                Fill out the form and our travel experts will contact you.
              </p>

              {success && (
                <div className="alert alert-success">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Full Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                    />
                    <small className="text-danger">{errors.name}</small>
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email Address"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                    />
                    <small className="text-danger">{errors.email}</small>
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Phone Number"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    <small className="text-danger">{errors.phone}</small>
                  </div>

                  <div className="col-md-6 mb-3">
                    <select
                      className="form-select"
                      name="destination"
                      value={form.destination}
                      onChange={handleChange}
                    >
                      <option value="">Choose Destination</option>
                      <option>Bali</option>
                      <option>Dubai</option>
                      <option>Paris</option>
                      <option>Maldives</option>
                      <option>Switzerland</option>
                      <option>Tokyo</option>
                    </select>

                    <small className="text-danger">
                      {errors.destination}
                    </small>
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      min={today}
                      value={form.date}
                      onChange={handleChange}
                    />

                    <small className="text-danger">
                      {errors.date}
                    </small>
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Travelers"
                      name="travelers"
                      min="1"
                      value={form.travelers}
                      onChange={handleChange}
                    />

                    <small className="text-danger">
                      {errors.travelers}
                    </small>
                  </div>

                  <div className="col-12 mb-3">
                    <textarea
                      rows="5"
                      className="form-control"
                      placeholder="Additional Message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="text-center">

                    <button
                      className="btn booking-btn"
                    >
                      Book Now
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default BookingForm;