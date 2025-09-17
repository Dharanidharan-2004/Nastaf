import React from "react";
import "./HomePage.css";
import img1 from "../Assets/img1.jpg"
import img4 from "../Assets/img4.jpg"
import { Link } from "react-router-dom";


const HomePage = () => {
  return (
    <div>
      <div className="homeContainer">
        <img className="welcome" src={img1} alt="img1" />
        <h1>Welcome to MyWebsite</h1>
        <p>
          We’re glad to have you here! Explore our pages to learn more about who we are,
          the services we offer, and how you can get in touch with us.
        </p>
        <p>
          Our goal is to provide you with a seamless experience while exploring our platform.
          Whether you’re looking for information, support, or just want to connect – you’re in the right place.
        </p>
        <Link to="/about" ><button className="explore">Explore More</button></Link>
      </div>

      <div className="homeContainer">
        <img className="img4" src={img4} alt="img4" />
        <h1>Building Simple and Smart Web Experiences</h1>
        <p>This is a simple React website with Home, About, and Contact pages.
          Navigate through the menu or click below to know more about us.</p>
        <Link to="/contact" ><button className="explore">Contact Us</button></Link>
      </div>

    </div>
  );
};

export default HomePage;
