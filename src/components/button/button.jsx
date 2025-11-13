import { useNavigate } from 'react-router-dom';
import './button.css'


function Button(props) {
    const navigate = useNavigate()
    const navigateTo = () => navigate(props.goTo);
    return (
        <button 
            className='btn'
            onClick={navigateTo}
        >
            {props.text}
        </button>
    );
}
  
export default Button;