import { useState } from "react";
import "./rubberBandChar.css"
import PropTypes from 'prop-types';

function RubberBandChar(props) {
    const [isHovered, setHovered] = useState(false);
    const toggleHover = () => setHovered(!isHovered);

    return (
        <span 
            className={isHovered ? "rubbberBandChar rubbberBand" : "rubbberBandChar" }
            aria-hidden="true"
            onMouseEnter={toggleHover}
            onAnimationEnd={toggleHover}
        >
            {props.char}
        </span>
    );
}
  
export default RubberBandChar;

RubberBandChar.propTypes = {  char: PropTypes.string };