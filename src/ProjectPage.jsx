import ItemPage from "./ItemPage";
import { getProjectBySlug } from "./projectData";

function ProjectPage() {
  return (
    <ItemPage
      getItem={getProjectBySlug}
      backTo="/#projects"
      backLabel="Projects"
    />
  );
}

export default ProjectPage;
