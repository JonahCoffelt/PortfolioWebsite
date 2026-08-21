import CardSection from "./CardSection";
import { gameData } from "./gameData";

function Games() {
  return (
    <CardSection
      id="games"
      title="Games"
      items={gameData}
      pathPrefix="/games"
    />
  );
}

export default Games;
