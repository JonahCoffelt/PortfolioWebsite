import CardSection from "./CardSection";
import { experienceData } from "./experienceData";

function Experience() {
  return (
    <CardSection
      id="experience"
      title="Experience"
      items={experienceData}
      pathPrefix="/experience"
      columns={2}
    />
  );
}

export default Experience;
