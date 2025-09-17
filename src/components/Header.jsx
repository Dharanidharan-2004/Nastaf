import React from 'react';
import { NavLink } from "react-router-dom";
import "./Header.css";
import img5 from "../Assets/img5.webp"

const Header = () => {
  return (
    <header className="navbar">
      <div>
        <img className='headerImg' src={img5} alt="img5" />
      </div>
      <div className="logo">MyWebsite</div>
      <nav>
        <ul className="navLinks">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
