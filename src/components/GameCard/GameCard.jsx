function GameCard({ title, image, children }) {
  return (
    <article>
      {image && <img src={image} alt={`Cover of ${title}`} />}
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export default GameCard;
