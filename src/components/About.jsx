import "./About.css";
import useRevealAnimation from "../hooks/useRevealAnimation.js";
import portrait from "../assets/DSC_5953.png";

function About() {
    const scope = useRevealAnimation();

    return (
        <section className="about-section" ref={scope}>
            <div className="about-content">
                <p className="section-label reveal">ABOUT ME</p>

                <h2 className="about-title reveal">
                    COMPUTER ENGINEERING STUDENT
                </h2>

                <p className="about-text reveal">
                    I'm a Computer Engineering student interested in software,
                    embedded systems, web development, and 3D design.
                </p>
                <div className="about-disciplines reveal" aria-label="Areas of interest">
                    <span>SOFTWARE</span><span>EMBEDDED SYSTEMS</span>
                    <span>WEB DEVELOPMENT</span><span>3D DESIGN</span>
                </div>
            </div>

            <figure className="about-profile reveal">
                <div className="about-photo-frame">
                    <img className="about-portrait" src={portrait} alt="Jerry Ning" />
                </div>
                <figcaption><span>JERRY NING</span><span> COMPUTER ENGINEER</span></figcaption>
            </figure>
        </section>
    );
}

export default About;
