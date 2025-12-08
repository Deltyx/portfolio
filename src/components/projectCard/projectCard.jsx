import PropTypes from "prop-types";
import "./projectCard.css";

const ProjectCard = ({ image, title, description }) => {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />
      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>
    </div>
  );
};

ProjectCard.propTypes = {
  image: PropTypes.string.isRequired,       // URL of the preview image
  title: PropTypes.string.isRequired,       // Project title
  description: PropTypes.string.isRequired, // Short description
};

export default ProjectCard;
