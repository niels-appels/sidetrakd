import axios from "axios";

const rawgClient = axios.create({
  baseURL: "https://api.rawg.io/api",
  timeout: 8000,
  params: {
    key: import.meta.env.VITE_RAWG_API_KEY,
  },
});

export async function getGames({ search, genres, platforms }, signal) {
  const { data } = await rawgClient.get("/games", {
    params: {
      search: search || undefined,
      genres: genres || undefined,
      platforms: platforms || undefined,
      page_size: 12,
    },
    signal,
  });

  if (!Array.isArray(data.results)) {
    throw new Error("Invalid games response");
  }

  return data;
}

export async function getGenres(signal) {
  const { data } = await rawgClient.get("/genres", { signal });

  if (!Array.isArray(data?.results)) {
    throw new Error("Invalid genres response");
  }

  return data;
}

export async function getGameById(id, signal) {
  const { data } = await rawgClient.get(`/games/${encodeURIComponent(id)}`, {
    signal,
  });

  if (!data || typeof data !== "object" || Array.isArray(data) || !data.name) {
    throw new Error("Invalid game response");
  }

  return data;
}
