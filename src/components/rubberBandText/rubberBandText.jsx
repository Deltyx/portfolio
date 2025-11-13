import PropTypes from 'prop-types';
import { stringToArray } from "../../tools/tools";
import RubberBandChar from '../rubberBandChar/rubberBandChar';

function RubberBandText(props) {
    // Transform a string into an array
    const textToDisplay = stringToArray(props.text);

    return (
        <>
            {textToDisplay.map((c, index) => {
                if(/\s/.test(c)) return " "; // Return a whitespace if c is one, instead of a stylized character
                return <RubberBandChar key={index} char={c} />
            })}
        </>
    );
}
  
export default RubberBandText;

RubberBandText.propTypes = {  text: PropTypes.string };