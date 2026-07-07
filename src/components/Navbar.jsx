import { useEffect, useState } from "react";
import "./../styles/Navbar.css";
import { MdTravelExplore } from "react-icons/md";

function Navbar() {

    const [scrolled,setScrolled]=useState(false);

    useEffect(()=>{

        const handleScroll=()=>{

            if(window.scrollY>80){
                setScrolled(true);
            }else{
                setScrolled(false);
            }

        }

        window.addEventListener("scroll",handleScroll);

        return ()=>window.removeEventListener("scroll",handleScroll);

    },[]);

    return(

        <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? "navbar-scrolled" : ""}`}>

            <div className="container">

                <a href="#hero" className="navbar-brand logo">

                    <MdTravelExplore className="logo-icon"/>

                    <span>Roamify</span>

                </a>

                <button
                className="navbar-toggler"
                data-bs-toggle="collapse"
                data-bs-target="#navMenu">

                    ☰

                </button>

                <div className="collapse navbar-collapse" id="navMenu">

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <a href="#hero" className="nav-link">Home</a>
                        </li>

                        <li className="nav-item">
                            <a href="#destinations" className="nav-link">Destinations</a>
                        </li>

                        <li className="nav-item">
                            <a href="#packages" className="nav-link">Packages</a>
                        </li>

                        <li className="nav-item">
                            <a href="#about" className="nav-link">About</a>
                        </li>

                        <li className="nav-item">
                            <a href="#testimonials" className="nav-link">Testimonials</a>
                        </li>

                        <li className="nav-item">
                            <a href="#booking" className="nav-link">Booking</a>
                        </li>

                        <li className="nav-item">
                            <a href="#contact" className="nav-link">Contact</a>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;