export function releaseDateText(game) {
  if (game.released) return game.released;
  return game.tba ? "TBA" : "Unknown";
}
