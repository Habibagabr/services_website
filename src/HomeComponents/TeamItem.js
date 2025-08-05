import linkedinImage from "../images/linkedin.png";

export function TeamItem({ name, jobTitle, description, image, linkedin }) {
    return (
        <div className="teamItem-container">
            <div className="teamItem-header">
                <img className="memberImage" src={image} alt={name} />

                <div className="teammember-info">
                    <p className="name">{name}</p>
                    <p className="title">{jobTitle}</p>
                </div>

                <a href={linkedin} target="_blank" rel="noreferrer">
                    <img className="memberlinkedin" src={linkedinImage} alt="LinkedIn" />
                </a>
            </div>

            <hr style={{ marginTop: "20px", marginBottom: "10px", border: "0.5px solid black" }} />

            <p className="team-description">{description}</p>
        </div>
    );
}
