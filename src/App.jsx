import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import BookingForm from "./components/BookingForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";
import Loader from "./components/Loader";

import "./styles/Responsive.css";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    setTimeout(() => {
      setLoading(false);
    }, 1500);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Destinations />
      <Packages />
      <About />
      <Testimonials />
      <BookingForm />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;