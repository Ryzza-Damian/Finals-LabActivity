import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <h1 className="logo">MyPortfolio</h1>
      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        {["/", "/about", "/projects", "/contact"].map((path, idx) => (
          <li key={idx}>
            <Link
              to={path}
              className={location.pathname === path ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              {path === "/" ? "Home" : path.replace("/", "").charAt(0).toUpperCase() + path.slice(2)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;