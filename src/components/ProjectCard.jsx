import "./ProjectCard.css";
import useProjectCardReveal from "../hooks/useProjectCardReveal.js";

function ProjectCard({ title, description, image, imageStyle, onClick }) {
    const cardRef = useProjectCardReveal(image);
    return (
        <button ref={cardRef} type="button" className="project-card" onClick={onClick}>
            <span className="project-card-image">
            <img
                src={image}
                alt={title}
                style={imageStyle}
                loading="eager"
                decoding="async"
            />
            </span>
            <span className="project-card-content">
                <span className="project-card-title">{title}</span>
                <span className="project-card-description">{description}</span>
                <span className="project-card-action">VIEW PROJECT</span>
            </span>
        </button>
    );
}

export default ProjectCard;
