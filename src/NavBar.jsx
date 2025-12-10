import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div>
      <h1>NavBar Demo</h1>
      <nav className="navbar">
        <ul>
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/aboutUs">AboutUs</Link>
          </li>
          <li>
            <Link to="/service">Service</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
