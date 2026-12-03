import "./ProjectCard.css";

function ProjectCard({ title, description, image, imageStyle, onClick }) {
    return (
        <button type="button" className="project-card reveal" onClick={onClick}>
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
