import Brand from "./Brand.jsx";
import "./Header.css";

function Header({ menuOpen, onMenuToggle, onMenuClose, theme, onThemeToggle }) {
  return (
    <header className="site-header">
      <Brand />
      <button
        className="theme-toggle"
        type="button"
        role="switch"
        aria-checked={theme === "dark"}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        onClick={onThemeToggle}
      >
        <span className="theme-icon" aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
      </button>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={onMenuToggle}
      >
        <span className="sr-only">Toggle navigation</span>
        <span /><span />
      </button>
      <nav className={`nav-links${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
        <a href="#services" onClick={onMenuClose}>Services</a>
        <a href="#packages" onClick={onMenuClose}>Packages</a>
        <a href="#about" onClick={onMenuClose}>About</a>
        <a className="nav-cta" href="#contact" onClick={onMenuClose}>Let’s talk <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

export default Header;
