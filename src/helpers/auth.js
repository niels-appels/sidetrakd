import noviClient from "./noviClient";

export async function loginUser(email, password) {
  const response = await noviClient.post("/login", { email, password });
  return response.data.token;
}

export async function registerUser(email, password) {
  // Zonder een specifieke rol zou een nieuwe user een 403 op protected collections kunnen krijgen
  await noviClient.post("/users", { email, password, roles: ["user"] });
}