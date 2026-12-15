import { Link } from "react-router-dom";
import GameImage from "../GameImage/GameImage.jsx";
import "./GameCard.css";

function GameCard({ id, title, image, children }) {
  return (
    <article className="game-card">
      <GameImage className="game-card__image" src={image} title={title} />
      <h3>
        <Link to={`/games/${id}`}>{title}</Link>
      </h3>
      {children}
    </article>
  );
}

export default GameCard;
