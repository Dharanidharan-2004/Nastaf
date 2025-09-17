import React, { useState } from "react";
import "./ContactPage.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully...");
    console.log(formData);
  };

  return (
    <div className="mainContainer">
      <div className="contactWrapper">
        <div className="leftContent">
          <h1>Get in Touch</h1>
          <p>
            We’d love to hear from you! Whether you have questions, feedback,
            or just want to say hello, feel free to reach out to us anytime.
          </p>
          <p>
            Our team will get back to you as soon as possible.
            Thank you for connecting with <strong>MyWebsite</strong>!
          </p>
        </div>


        <div className="contactContainer">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit} className="contactForm">
            <div className="formRow">
              <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
              <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
            </div>

            <div className="formRow">
              <input type="email" name="email" placeholder="E-mail" value={formData.email} onChange={handleChange} required />
              <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
            </div>

            <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} required />
            <button type="submit" className="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

