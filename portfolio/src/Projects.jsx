import CardSection from "./CardSection";
import { projectData } from "./projectData";

function Projects() {
  return (
    <CardSection
      id="projects"
      title="Projects"
      items={projectData}
      pathPrefix="/projects"
    />
  );
}

export default Projects;
