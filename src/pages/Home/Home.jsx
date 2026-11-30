import { Link } from "react-router-dom";
import GameCard from "../../components/GameCard/GameCard";
import { featuredGames } from "../../constants/featuredGames";
import "./Home.css";

function Home() {
  return (
    <>
      <section className="home__hero">
        <h1>SideTrakd - game backlog tracker</h1>
        <p>
          Keep track of the games you want to play, are playing or have
          finished.
        </p>
        <Link to="/search">Find a game</Link>
      </section>

      <section className="home__featured">
        <h2 className="home__featured-title">Featured</h2>
        {featuredGames.map((game) => (
          <GameCard
            key={game.id}
            id={game.id}
            title={game.title}
            image={game.image}
          />
        ))}
      </section>
    </>
  );
}

export default Home;
