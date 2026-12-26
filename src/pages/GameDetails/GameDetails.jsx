import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getGameById } from "../../helpers/rawgClient.js";
import { releaseDateText } from "../../helpers/gameText.js";
import { AuthContext } from "../../context/AuthContext.jsx";
import BacklogAction from "../../components/BacklogAction/BacklogAction.jsx";
import GameImage from "../../components/GameImage/GameImage.jsx";
import StatusMessage from "../../components/StatusMessage/StatusMessage.jsx";
import GameSeries from "../../components/GameSeries/GameSeries.jsx";
import GameScreenshots from "../../components/GameScreenshots/GameScreenshots.jsx";
import { SAMPLE_DATA_MESSAGE } from "../../constants/messages.js";
import "./GameDetails.css";

function namesOrUnknown(items) {
  if (!Array.isArray(items)) return "Unknown";

  const names = items.filter((item) => item?.name).map((item) => item.name);
  return names.length > 0 ? names.join(", ") : "Unknown";
}

function GameDetails() {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useContext(AuthContext);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [sampleData, setSampleData] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGame() {
      setLoading(true);
      setError(false);
      setNotFound(false);
      setGame(null);
      setSampleData(false);

      try {
        const { data, fromMock } = await getGameById(id, controller.signal);
        if (controller.signal.aborted) return;
        setGame(data);
        setSampleData(fromMock);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Could not load game.");
        if (error?.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(true);
        }
      }

      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }

    fetchGame();

    return () => controller.abort();
  }, [id]);

  const platforms = Array.isArray(game?.platforms)
    ? game.platforms.map((item) => item?.platform)
    : [];

  return (
    <>
      <Link to="/search">Back to search</Link>

      {loading && <StatusMessage>Loading game...</StatusMessage>}
      {error && (
        <StatusMessage type="error">
          Could not load game. Please try again.
        </StatusMessage>
      )}
      {sampleData && !loading && (
        <StatusMessage>{SAMPLE_DATA_MESSAGE}</StatusMessage>
      )}
      {notFound && <StatusMessage type="error">Game not found.</StatusMessage>}

      {game && (
        <>
          <article className="game-details">
            <div className="game-details__summary">
              <GameImage
                className="game-details__image"
                src={game.background_image}
                title={game.name}
              />
              <div className="game-details__info">
                <h1>{game.name}</h1>
                <dl>
                  <dt>Released</dt>
                  <dd>{releaseDateText(game)}</dd>
                  <dt>Rating</dt>
                  <dd>
                    {game.ratings_count > 0 && typeof game.rating === "number"
                      ? `${game.rating} / 5`
                      : "Not rated yet"}
                  </dd>
                  <dt>Genres</dt>
                  <dd>{namesOrUnknown(game.genres)}</dd>
                  <dt>Platforms</dt>
                  <dd>{namesOrUnknown(platforms)}</dd>
                  <dt>Developers</dt>
                  <dd>{namesOrUnknown(game.developers)}</dd>
                </dl>
                {user ? (
                  <BacklogAction
                    key={`${user.userId}:${game.id}`}
                    userId={user.userId}
                    game={game}
                  />
                ) : (
                  <p>
                    <Link to="/login" state={{ from: location }}>
                      Log in
                    </Link>{" "}
                    to add this game to your backlog.
                  </p>
                )}
              </div>
            </div>
            <section
              className="game-details__about"
              aria-labelledby="game-details-about"
            >
              <h2 id="game-details-about">About</h2>
              <p className="game-details__description">
                {game.description_raw || "No description available."}
              </p>
            </section>
          </article>
          <GameSeries key={`series-${game.id}`} gameId={game.id} />
          <GameScreenshots
            key={`screenshots-${game.id}`}
            gameId={game.id}
            title={game.name}
          />
        </>
      )}
    </>
  );
}

export default GameDetails;
