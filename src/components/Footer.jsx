import Brand from "./Brand.jsx";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <Brand footer />
      <p>Good websites deserve great upkeep.</p>
      <a
        className="footer-portfolio"
        href="https://my-portfolio-app-vercel.vercel.app/"
        target="_blank"
        rel="noreferrer"
      >
        Portfolio <span aria-hidden="true">↗</span>
      </a>
      <span className="copyright">
        © {new Date().getFullYear()} IL Web Works
      </span>
    </footer>
  );
}

export default Footer;
