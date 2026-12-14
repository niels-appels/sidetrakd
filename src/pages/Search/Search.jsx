import { useEffect, useState } from "react";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import FilterSelect from "../../components/FilterSelect/FilterSelect.jsx";
import GameCard from "../../components/GameCard/GameCard.jsx";
import StatusMessage from "../../components/StatusMessage/StatusMessage.jsx";
import { SAMPLE_DATA_MESSAGE } from "../../constants/messages.js";
import { PLATFORM_OPTIONS } from "../../constants/platforms.js";
import { getGames, getGenres } from "../../helpers/rawgClient.js";
import { releaseDateText } from "../../helpers/gameText.js";
import "./Search.css";

const ALL_GENRES = { value: "", label: "All genres" };

function Search() {
  const [title, setTitle] = useState("");
  const [query, setQuery] = useState({
    search: "",
    genres: "",
    platforms: "",
  });
  const [genreOptions, setGenreOptions] = useState([ALL_GENRES]);
  const [genresLoading, setGenresLoading] = useState(true);
  const [genresError, setGenresError] = useState(false);
  const [genresSampleData, setGenresSampleData] = useState(false);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sampleData, setSampleData] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGenres() {
      try {
        const { data, fromMock } = await getGenres(controller.signal);
        if (controller.signal.aborted) return;

        const options = data.results.map((genre) => ({
          value: genre.slug,
          label: genre.name,
        }));

        setGenreOptions([ALL_GENRES, ...options]);
        setGenresSampleData(fromMock);
      } catch {
        if (controller.signal.aborted) return;
        console.error("Could not load genres.");
        setGenresError(true);
      }

      if (!controller.signal.aborted) {
        setGenresLoading(false);
      }
    }

    fetchGenres();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGames() {
      setLoading(true);
      setError(false);
      setGames([]);
      setSampleData(false);

      try {
        const { data, fromMock } = await getGames(query, controller.signal);
        if (controller.signal.aborted) return;
        setGames(data.results);
        setSampleData(fromMock);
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
    setQuery((previous) => ({ ...previous, search: title.trim() }));
  }

  function handleGenreChange(event) {
    setQuery((previous) => ({ ...previous, genres: event.target.value }));
  }

  function handlePlatformChange(event) {
    setQuery((previous) => ({ ...previous, platforms: event.target.value }));
  }

  return (
    <>
      <h1>Search</h1>
      <SearchBar
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onSearch={handleSearch}
      />
      <div className="search__filters">
        <FilterSelect
          label={genresLoading ? "Genre (loading...)" : "Genre"}
          id="genre"
          options={genreOptions}
          value={query.genres}
          onChange={handleGenreChange}
          disabled={genresLoading}
        />
        <FilterSelect
          label="Platform"
          id="platform"
          options={PLATFORM_OPTIONS}
          value={query.platforms}
          onChange={handlePlatformChange}
        />
      </div>

      {genresError && (
        <StatusMessage type="error">
          Could not load genres, so only All genres is available.
        </StatusMessage>
      )}
      {genresSampleData && (
        <StatusMessage>
          Live RAWG genres are unavailable. Sample genre options are being
          shown.
        </StatusMessage>
      )}
      {loading && <StatusMessage>Loading games...</StatusMessage>}
      {error && (
        <StatusMessage type="error">
          Could not load games. Please try again.
        </StatusMessage>
      )}
      {sampleData && !loading && (
        <StatusMessage>{SAMPLE_DATA_MESSAGE}</StatusMessage>
      )}
      {!loading && !error && games.length === 0 && (
        <StatusMessage>
          No games found. Try another search or filter.
        </StatusMessage>
      )}

      {!loading && !error && games.length > 0 && (
        <section className="search__results">
          <h2 className="search__results-title">Results</h2>
          {games.map((game) => (
            <GameCard
              key={game.id}
              id={game.id}
              title={game.name}
              image={game.background_image}
            >
              <p>Released: {releaseDateText(game)}</p>
            </GameCard>
          ))}
        </section>
      )}
    </>
  );
}

export default Search;
