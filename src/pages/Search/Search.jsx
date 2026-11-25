import { useEffect, useState } from "react";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import GameCard from "../../components/GameCard/GameCard.jsx";
import { getGames } from "../../helpers/rawgClient.js";

function Search() {
  const [title, setTitle] = useState("");
  const [query, setQuery] = useState({ search: "" });
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGames() {
      setLoading(true);
      setError(false);
      setGames([]);

      try {
        const data = await getGames(query, controller.signal);
        if (controller.signal.aborted) return;
        setGames(data.results);
      } catch {
        if (controller.signal.aborted) return;
        console.error("Could not load games.");
        setError(true);
      }

      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }

    fetchGames();

    return () => controller.abort();
  }, [query]);

  function handleSearch() {
    setQuery({ search: title.trim() });
  }

  return (
    <main>
      <h1>Search</h1>
      <SearchBar
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onSearch={handleSearch}
      />

      {loading && <p role="status">Loading games...</p>}
      {error && <p role="alert">Could not load games. Please try again.</p>}
      {!loading && !error && games.length === 0 && (
        <p role="status">No games found. Try another search.</p>
      )}

      {!loading && !error && games.length > 0 && (
        <section>
          <h2>Results</h2>
          {games.map((game) => (
            <GameCard
              key={game.id}
              title={game.name}
              image={game.background_image}
            >
              <p>Released: {game.released || (game.tba ? "TBA" : "Unknown")}</p>
            </GameCard>
          ))}
        </section>
      )}
    </main>
  );
}

export default Search;
