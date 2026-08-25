import { useState } from "react";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaBars,
  FaTimes
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="nav-container">

        <Link
          to="home"
          smooth={true}
          duration={600}
          className="logo"
        >
          MV<span>.</span>
        </Link>

        <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

          <Link
            to="home"
            smooth={true}
            duration={600}
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="about"
            smooth={true}
            duration={600}
            onClick={closeMenu}
          >
            About
          </Link>

          <Link
            to="experience"
            smooth={true}
            duration={600}
            onClick={closeMenu}
          >
            Experience
          </Link>

          <Link
            to="projects"
            smooth={true}
            duration={600}
            onClick={closeMenu}
          >
            Projects
          </Link>

          <Link
            to="skills"
            smooth={true}
            duration={600}
            onClick={closeMenu}
          >
            Skills
          </Link>

          <Link
            to="contact"
            smooth={true}
            duration={600}
            onClick={closeMenu}
          >
            Contact
          </Link>

        </nav>

        <div className="nav-right">

          <a
            href="https://github.com/Muskan253-verma"
            target="_blank"
            rel="noreferrer"
            className="nav-icon"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/muskan-verma-4353bb244/"
            target="_blank"
            rel="noreferrer"
            className="nav-icon"
          >
            <FaLinkedin />
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;