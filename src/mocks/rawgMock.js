import gamesResponse from "./rawgGames.json";
import gameDetails from "./rawgGameDetails.json";
import genresResponse from "./rawgGenres.json";

export const mockGenres = genresResponse;

export function filterMockGames({ search, genres, platforms }) {
  const term = (search || "").toLowerCase();
  const results = gamesResponse.results.filter((game) => {
    const genreSlugs = game.genres.map((item) => item.slug);
    const platformIds = game.platforms.map((item) => String(item.platform.id));

    return (
      game.name.toLowerCase().includes(term) &&
      (!genres || genreSlugs.includes(genres)) &&
      (!platforms || platformIds.includes(platforms))
    );
  });

  return { ...gamesResponse, count: results.length, results };
}

// Details open by id or by slug, like the live details route.
export function findMockGame(idOrSlug) {
  return gameDetails.find(
    (game) => String(game.id) === idOrSlug || game.slug === idOrSlug,
  );
}
