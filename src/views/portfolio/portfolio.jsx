import "./portfolio.css";
import ProjectCard from "../../components/projectCard/projectCard";
import RubberBandText from "../../components/rubberBandText/rubberBandText";

function Portfolio() {
    return (
        <section className="portfolio-section">
            <h1 className="title-presentation-works" aria-label="My Works :">
                <RubberBandText text="My Works :" />
            </h1>
            <ProjectCard
                image="https://via.placeholder.com/150"
                title="My Awesome Project"
                description="A web app that helps users track their daily habits."
            />
            <ProjectCard
                image="https://via.placeholder.com/150"
                title="My Awesome Project"
                description="A web app that helps users track their daily habits."
            />
            <ProjectCard
                image="https://via.placeholder.com/150"
                title="My Awesome Project"
                description="A web app that helps users track their daily habits."
            />
        </section>
    );
}
  
export default Portfolio;