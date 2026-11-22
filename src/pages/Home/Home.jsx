import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <section>
        <h1>Game Backlog Tracker</h1>
        <p>
          Keep track of the games you want to play, are playing or have
          finished.
        </p>
        <Link to="/search">Find a game</Link>
      </section>
    </main>
  );
}

export default Home;
