import axios from "axios";

const rawgClient = axios.create({
  baseURL: "https://api.rawg.io/api",
  timeout: 8000,
  params: {
    key: import.meta.env.VITE_RAWG_API_KEY,
  },
});

export async function getGames({ search }, signal) {
  const { data } = await rawgClient.get("/games", {
    params: {
      search: search || undefined,
      page_size: 12,
    },
    signal,
  });

  if (!Array.isArray(data.results)) {
    throw new Error("Invalid games response");
  }

  return data;
}
