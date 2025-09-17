import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div class="footerContent">
    <h1>About Our Website</h1>
    <p>
      Welcome to MyWebsite! We provide high-quality services and resources to help you 
      explore, learn, and grow. Our mission is to deliver the best experience for all our users.
    </p>
    <p>
      Contact us anytime for support, feedback, or collaborations. We’re always here to help!
    </p>
  </div>
      <div className="footerContainer">
        <h2 className="footerTitle">MyWebsite</h2>
        <div className="footerLinks">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>
        <p className="footerCopy">
          © {new Date().getFullYear()} MyWebsite. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

