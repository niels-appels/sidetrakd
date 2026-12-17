import { useEffect, useState } from "react";
import { getGameScreenshots } from "../../helpers/rawgClient.js";
import GameImage from "../GameImage/GameImage.jsx";
import StatusMessage from "../StatusMessage/StatusMessage.jsx";

function GameScreenshots({ gameId, title }) {
  const [screenshots, setScreenshots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchScreenshots() {
      setLoading(true);
      setError(false);
      setScreenshots([]);
      try {
        const response = await getGameScreenshots(gameId, controller.signal);
        if (controller.signal.aborted) return;
        setScreenshots(response);
      } catch {
        if (controller.signal.aborted) return;
        console.error("Could not load screenshots.");
        setError(true);
      }
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
    fetchScreenshots();
    return () => controller.abort();
  }, [gameId]);

  return (
    <section
      className="game-details__extra"
      aria-labelledby="screenshots-heading"
    >
      <h2 id="screenshots-heading">Screenshots</h2>
      {loading && <StatusMessage>Loading screenshots...</StatusMessage>}
      {error && (
        <StatusMessage type="error">Could not load screenshots.</StatusMessage>
      )}
      {!loading && !error && screenshots.length === 0 && (
        <StatusMessage>No screenshots found.</StatusMessage>
      )}
      {!loading && !error && screenshots.length > 0 && (
        <div className="game-details__screenshots">
          {screenshots.map((screenshot, index) => (
            <GameImage
              key={screenshot.id}
              className="game-details__screenshot"
              src={screenshot.image}
              title={title}
              altText={`Screenshot ${index + 1} of ${title}`}
              fallbackAlt={`Screenshot ${index + 1} unavailable for ${title}`}
              unavailableText="Screenshot unavailable"
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default GameScreenshots;
