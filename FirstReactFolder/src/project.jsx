import {project} from './data/project'
import ProjectCard from './projectcard';

function ProjectSection(){

    return(
        <div className="projectContainer">
            <h1>My Projects</h1>
            <div className="projectItems">
                {project.map((item) => (
                    <ProjectCard
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                    />
                ))}
            </div>
        </div>
    );

}

export default ProjectSection