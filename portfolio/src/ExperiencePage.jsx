import ItemPage from "./ItemPage";
import { getExperienceBySlug } from "./experienceData";

function ExperiencePage() {
  return (
    <ItemPage
      getItem={getExperienceBySlug}
      backTo="/#experience"
      backLabel="Experience"
    />
  );
}

export default ExperiencePage;
