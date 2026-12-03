import "./Contact.css";
import useRevealAnimation from "../hooks/useRevealAnimation.js";

function Contact() {
    const scope = useRevealAnimation();

    return (
        <section className="contact-section" ref={scope}>
            <p className="section-label reveal">CONTACT / START A CONVERSATION</p>

            <h2 className="contact-title reveal">
                LET'S BUILD<br /><span>SOMETHING.</span>
            </h2>

            <div className="contact-bottom">
            <p className="contact-note reveal">Interested in working together?<br />Feel free to reach out regarding work opportunities, projects, or general inquiries</p>
            <div className="contact-links reveal">
                <a href="mailto:jerry.ning1025@gmail.com">
                    <span>EMAIL</span><span className="contact-link-detail"></span>
                </a>

                <a href="https://github.com/fungusfliess" target="_blank" rel="noopener noreferrer">
                    <span>GITHUB</span><span className="contact-link-detail"></span>
                </a>

                <a href ="https://www.linkedin.com/in/jerry-ning/" target="_blank" rel="noopener noreferrer">
                    <span>LINKEDIN</span><span className="contact-link-detail"></span>
                </a>
            </div>
            </div>
            <div className="contact-signoff" aria-hidden="true">JERRY NING <span>ENGINEERING MEETS DESIGN</span></div>
        </section>
    );
}

export default Contact;
