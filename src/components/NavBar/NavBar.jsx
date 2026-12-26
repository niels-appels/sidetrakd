import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Button from "../Button/Button.jsx";
import ThemeToggle from "../ThemeToggle/ThemeToggle.jsx";
import "./NavBar.css";

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="nav-bar">
      <ul className="nav-bar__list">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/search">Search</Link>
        </li>
        {user ? (
          <>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-bar__user">{user.email}</li>
            <li>
              <Button onClick={handleLogout}>Log out</Button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </>
        )}
        <li className="nav-bar__theme">
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
