import { useState } from "react";
import "./navbarLogo.css"
import PropTypes from 'prop-types';

function NavbarLogo(props) {
    const [isHovered, setHovered] = useState(false);
    const toggleHover = () => setHovered(!isHovered);

    return (
        <img 
            className={isHovered ? "navbar-logo rubbberBand" : "navbar-logo" }
            onMouseEnter={toggleHover}
            onAnimationEnd={toggleHover}
            src={props.img}
            alt="Navbar Logo"
         />
    );
}
  
export default NavbarLogo;

NavbarLogo.propTypes = {  img: PropTypes.string };