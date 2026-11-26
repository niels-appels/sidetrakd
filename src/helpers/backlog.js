import noviClient from "./noviClient.js";
import { TOKEN_KEY } from "../constants/auth.js";
import { STATUSES } from "../constants/statuses.js";

function authConfig(signal) {
  const token = localStorage.getItem(TOKEN_KEY);

  if (!token) {
    throw new Error("Missing session token.");
  }

  return {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  };
}

export async function getBacklog(userId, signal) {
  const { data } = await noviClient.get("/backlogItems", {
    ...authConfig(signal),
    params: { userId },
  });

  if (!Array.isArray(data)) {
    throw new Error("Invalid backlog response.");
  }

  return data.filter((item) => item.userId === userId);
}

export async function addToBacklog(userId, game) {
  const { data } = await noviClient.post(
    "/backlogItems",
    {
      userId,
      rawgId: game.id,
      title: game.name,
      imageUrl: game.background_image || undefined,
      status: STATUSES[0],
    },
    authConfig(),
  );

  if (
    !data ||
    data.userId !== userId ||
    data.rawgId !== game.id ||
    !data.status
  ) {
    throw new Error("Invalid add-to-backlog response.");
  }

  return data;
}

export async function updateBacklogStatus(itemId, status) {
  const { data } = await noviClient.patch(
    `/backlogItems/${itemId}`,
    { status },
    authConfig(),
  );

  if (!data || data.id !== itemId || data.status !== status) {
    throw new Error("Invalid status update response.");
  }

  return data;
}

export async function removeFromBacklog(itemId) {
  await noviClient.delete(`/backlogItems/${itemId}`, authConfig());
}
