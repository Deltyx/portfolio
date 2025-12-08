import Button from "../../components/button/button";
import RubberBandText from "../../components/rubberBandText/rubberBandText"

import "./about.css";

function About() {
    return (
        <section className="about-section">
            <div className="about-text-zone">
                <h1 className="title-presentation-about" aria-label="Hi, I'm Alexis, web developper">
                    <RubberBandText text="Hi," />
                    <br />
                    <RubberBandText text="I'm Alexis," />
                    <br />
                    <RubberBandText text="Web developper" />
                </h1>
                <p>Web developper for fun // Currently working as a Tech Support</p>
                <Button text="Contact me !" goTo="/contact"/>
            </div>
        </section>
    );
}
  
export default About;