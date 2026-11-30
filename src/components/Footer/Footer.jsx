import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p>
          Game data provided by{" "}
          <a href="https://rawg.io" target="_blank" rel="noreferrer">
            RAWG
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
