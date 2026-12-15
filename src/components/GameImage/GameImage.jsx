import { useState } from "react";

const PLACEHOLDER = "/cover-placeholder.jpg";

function GameImage({ src, title, className }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const [placeholderFailed, setPlaceholderFailed] = useState(false);
  const showPlaceholder = !src || src === failedSrc;

  function handleError() {
    if (showPlaceholder) {
      setPlaceholderFailed(true);
    } else {
      setFailedSrc(src);
    }
  }

  if (showPlaceholder && placeholderFailed) {
    return <p className={className}>Cover unavailable</p>;
  }

  return (
    <img
      className={className}
      src={showPlaceholder ? PLACEHOLDER : src}
      alt={
        showPlaceholder
          ? `No cover available for ${title}`
          : `Cover of ${title}`
      }
      onError={handleError}
    />
  );
}
export default GameImage;
