import { useEffect, useState } from "react";
import { getGameSeries } from "../../helpers/rawgClient.js";
import GameCard from "../GameCard/GameCard.jsx";
import StatusMessage from "../StatusMessage/StatusMessage.jsx";

function GameSeries({ gameId }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSeries() {
      setLoading(true);
      setError(false);
      setGames([]);

      try {
        const results = await getGameSeries(gameId, controller.signal);
        if (controller.signal.aborted) return;
        setGames(results);
      } catch {
        if (controller.signal.aborted) return;
        console.error("Could not load game series.");
        setError(true);
      }
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }

    fetchSeries();
    return () => controller.abort();
  }, [gameId]);
  return (
    <section
      className="game-details__extra"
      aria-labelledby="game-series-heading"
    >
      <h2 id="game-series-heading">Games in this series</h2>
      {loading && <StatusMessage>Loading series...</StatusMessage>}
      {error && (
        <StatusMessage type="error">Could not load game series.</StatusMessage>
      )}
      {!loading && !error && games.length === 0 && (
        <StatusMessage>No related games found.</StatusMessage>
      )}
      {!loading && !error && games.length > 0 && (
        <div className="game-details__series">
          {games.map((game) => (
            <GameCard
              key={game.id}
              id={game.id}
              title={game.name}
              image={game.background_image}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default GameSeries;
