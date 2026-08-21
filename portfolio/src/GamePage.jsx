import ItemPage from "./ItemPage";
import { getGameBySlug } from "./gameData";

function GamePage() {
  return (
    <ItemPage
      getItem={getGameBySlug}
      backTo="/#games"
      backLabel="Games"
    />
  );
}

export default GamePage;
