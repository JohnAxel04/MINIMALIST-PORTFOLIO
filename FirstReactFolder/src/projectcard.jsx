
function ProjectCard({image,title,description}){

    return(
        <div className="mainCard">
            <img src={image} alt={title} />
            {/* <h2>{title}</h2> */}
            {/* <p>{description}</p> */}
        </div>
    );

}

export default ProjectCard