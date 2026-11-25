import { Link } from "react-router-dom";
import "./GameCard.css";

function GameCard({ id, title, image, children }) {
  return (
    <article className="game-card">
      {image && (
        <img
          className="game-card__image"
          src={image}
          alt={`Cover of ${title}`}
        />
      )}
      <h3>
        <Link to={`/games/${id}`}>{title}</Link>
      </h3>
      {children}
    </article>
  );
}

export default GameCard;
