import { useState } from "react";

const PLACEHOLDER = "/cover-placeholder.jpg";

function GameImage({
  src,
  title,
  className,
  altText = `Cover of ${title}`,
  fallbackAlt = `No cover available for ${title}`,
  unavailableText = "Cover unavailable",
}) {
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
    return <p className={className}>{unavailableText}</p>;
  }

  return (
    <img
      className={className}
      src={showPlaceholder ? PLACEHOLDER : src}
      alt={showPlaceholder ? fallbackAlt : altText}
      onError={handleError}
    />
  );
}
export default GameImage;
