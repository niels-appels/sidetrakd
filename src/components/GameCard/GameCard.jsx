import "./GameCard.css";

function GameCard({ title, image, children }) {
  return (
    <article className="game-card">
      {image && (
        <img
          className="game-card__image"
          src={image}
          alt={`Cover of ${title}`}
        />
      )}
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export default GameCard;
