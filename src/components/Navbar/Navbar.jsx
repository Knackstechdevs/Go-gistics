import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets.js";
import { MoveRight } from "lucide-react";
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { StoreContext } from "../../context/StoreContext"; // import your actual context

const Navbar = () => {
  const { setBackground } = useContext(StoreContext);
  const [menu, setMenu] = useState('Home');

  return (
    <div className="navbar">
      <div className="logo">
        <img src={assets.Logo} alt="Go-gistics Logo" />
        <h1>Go-gistics</h1>
      </div>
      <ul>
        <li onClick={() => setMenu('Home')} className={menu === 'Home' ? 'active' : ''}>
          <AnchorLink href="#Home">Home</AnchorLink>
        </li>
        <li onClick={() => setMenu('About')} className={menu === 'About' ? 'active' : ''}>
          <AnchorLink href="#About">About Us</AnchorLink>
        </li>
        <li onClick={() => setMenu('Services')} className={menu === 'Services' ? 'active' : ''}>
          <AnchorLink href="#Services">Services</AnchorLink>
        </li>
        <li onClick={() => setMenu('Testimonials')} className={menu === 'Testimonials' ? 'active' : ''}>
          <AnchorLink href="#Testimonials">Testimonials</AnchorLink>
        </li>
        <li onClick={() => setMenu('Contact')} className={menu === 'Contact' ? 'active' : ''}>
          <AnchorLink href="#Contact">Contact Us</AnchorLink>
        </li>
      </ul>
      <div className="nav-btns">
        <button>Contact now</button>
        <div
          onClick={() => setBackground('url(public/assets/Image_2.jpg)')}
          className="icon"
        >
          <MoveRight color="#f5f5f5" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
