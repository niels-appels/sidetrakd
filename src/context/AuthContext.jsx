import { createContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { TOKEN_KEY } from "../constants/auth";

export const AuthContext = createContext(null);

function readUser(token) {
  try {
    const { userId, email, exp } = jwtDecode(token);

    if (!Number.isFinite(exp) || exp * 1000 <= Date.now()) {
      return null;
    }

    return { userId, email };
  } catch {
    return null;
  }
}

function readStoredUser() {
  const token = localStorage.getItem(TOKEN_KEY);

  if (!token) {
    return null;
  }

  const storedUser = readUser(token);

  if (!storedUser) {
    localStorage.removeItem(TOKEN_KEY);
  }

  return storedUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  function login(token) {
    const decodedUser = readUser(token);

    if (!decodedUser) {
      throw new Error("Invalid or expired token.");
    }

    localStorage.setItem(TOKEN_KEY, token);
    setUser(decodedUser);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}