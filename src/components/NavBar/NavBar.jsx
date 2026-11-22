import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/search">Search</Link>
    </nav>
  );
}

export default NavBar;