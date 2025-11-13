import "./navbar.css";
import logo from "../../assets/img/deltyx-profile.png"

import { Link } from "react-router-dom"

import NavbarLogo from "../navbarLogo/navbarLogo";

function Navbar() {
    return (
        <menu className="navbar-container">
            <div className="navbar-top">
                <Link to={"/"} className="navbarLink-logo">
                    <NavbarLogo img={logo} />
                    <span>Alexis</span>
                </Link>
                <span>Web developper</span>
            </div>
            <nav className="navbar-links_container">
                <Link to={"/about"} className="navbarLink">About</Link>
                <Link to={"/skills"} className="navbarLink">My Skills</Link>
                <Link to={"/portfolio"} className="navbarLink">Works</Link>
                <Link to={"/contact"} className="navbarLink">Contact</Link>
            </nav>
            <div className="nav-flex_placeholder" />
        </menu>
    );
}
  
export default Navbar;