import axios from "axios";
import {
  filterMockGames,
  findMockGame,
  mockGenres,
} from "../mocks/rawgMock.js";

const rawgClient = axios.create({
  baseURL: "https://api.rawg.io/api",
  timeout: 8000,
  params: {
    key: import.meta.env.VITE_RAWG_API_KEY,
  },
});

// Geen antwoord, een serverfout of de limiet bereikt (429) telt als "RAWG is niet beschikbaar".
// Een verkeerde key (401/403) of onbekende game (404) blijft een echte fout.
function isRawgUnavailable(error) {
  if (axios.isCancel(error)) return false;
  return (
    !error.response ||
    error.response.status >= 500 ||
    error.response.status === 429
  );
}

async function requestWithFallback(request, getMockData) {
  try {
    const { data } = await request();
    return { data, fromMock: false };
  } catch (error) {
    if (!isRawgUnavailable(error)) throw error;
    return { data: getMockData(), fromMock: true };
  }
}

export function getGames({ search, genres, platforms }, signal) {
  return requestWithFallback(
    async () => {
      const response = await rawgClient.get("/games", {
        params: {
          search: search || undefined,
          genres: genres || undefined,
          platforms: platforms || undefined,
          page_size: 12,
        },
        signal,
      });

      if (!Array.isArray(response.data?.results)) {
        throw new Error("Invalid games response");
      }

      return response;
    },
    () => filterMockGames({ search, genres, platforms }),
  );
}

export function getGenres(signal) {
  return requestWithFallback(
    async () => {
      const response = await rawgClient.get("/genres", { signal });

      if (!Array.isArray(response.data?.results)) {
        throw new Error("Invalid genres response");
      }

      return response;
    },
    () => mockGenres,
  );
}

export function getGameById(id, signal) {
  return requestWithFallback(
    async () => {
      const response = await rawgClient.get(
        `/games/${encodeURIComponent(id)}`,
        { signal },
      );
      const data = response.data;

      if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data) ||
        !data.name
      ) {
        throw new Error("Invalid game response");
      }

      return response;
    },
    () => {
      const game = findMockGame(id);
      if (!game) throw new Error("Game not found in sample data");
      return game;
    },
  );
}

export async function getGameSeries(id, signal) {
  const { data } = await rawgClient.get(
    `/games/${encodeURIComponent(id)}/game-series`,
    { signal },
  );

  if (!Array.isArray(data?.results)) {
    throw new Error("Invalid game series response");
  }

  return data.results;
}

export async function getGameScreenshots(id, signal) {
  const { data } = await rawgClient.get(
    `/games/${encodeURIComponent(id)}/screenshots`,
    { signal },
  );

  if (!Array.isArray(data?.results)) {
    throw new Error("Invalid screenshots response");
  }

  return data.results;
}
