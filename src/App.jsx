import { useEffect, useState } from "react";
import "../styles.css";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Packages from "./components/Packages.jsx";
import Services from "./components/Services.jsx";
import { processSteps } from "./data/siteContent.js";

function HeroArtwork() {
  return (
    <div className="hero-art" role="img" aria-label="Illustration of a website performance dashboard">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="spark spark-one">✳</div>
      <div className="spark spark-two">✦</div>
      <div className="browser-card">
        <div className="browser-top">
          <div className="window-dots"><i /><i /><i /></div>
          <div className="browser-url">yourwebsite.com</div>
          <span className="browser-menu">•••</span>
        </div>
        <div className="mock-page">
          <div className="mock-nav"><b>studio<span>.</span></b><i /><i /><i /><em /></div>
          <div className="mock-content">
            <div className="mock-copy">
              <span className="mock-kicker" />
              <b /><b />
              <div className="mock-button" />
            </div>
            <div className="mock-image"><span>✳</span></div>
          </div>
          <div className="mock-bottom"><i /><i /><i /></div>
        </div>
      </div>
      <div className="health-card">
        <span className="health-icon">✓</span>
        <div><small>Website health</small><strong>Looking good</strong></div>
        <span className="health-spark">↗</span>
      </div>
      <div className="speed-card">
        <span className="speed-label">PAGE SPEED</span>
        <div className="speed-number">92<span>/100</span></div>
        <div className="speed-bars">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
        <small>Fast feels better.</small>
      </div>
      <div className="art-caption">A little care goes a long way <span>↗</span></div>
    </div>
  );
}

function Process() {
  return (
    <section className="process section-wrap" id="process">
      <div className="section-heading">
        <div>
          <div className="eyebrow">NO MYSTERY, JUST A GOOD PROCESS</div>
          <h2>From “something’s off”<br />to all sorted.</h2>
        </div>
        <p>Clear communication at every step. You’ll know what’s happening before any work begins.</p>
      </div>
      <div className="process-grid">
        {processSteps.map((step) => (
          <article key={step.number}>
            <span>{step.number}</span>
            <div className="process-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [formFeedback, setFormFeedback] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    } catch {
      // Use the system preference when storage is unavailable.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Theme switching still works when persistent storage is unavailable.
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#1c1a14" : "#e5eddf");
  }, [theme]);

  function handleSubmit(event) {
    event.preventDefault();
    setFormFeedback("Thanks — your details are validated. Connect an inbox or form service to receive enquiries.");
  }

  return (
    <>
      <Header
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((isOpen) => !isOpen)}
        onMenuClose={() => setMenuOpen(false)}
        theme={theme}
        onThemeToggle={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
      />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> YOUR WEBSITE, IN GOOD HANDS</div>
            <h1>Good websites<br />deserve <span>great upkeep.</span></h1>
            <p className="hero-intro">
              Thoughtful fixes, faster pages and dependable updates for the website you’ve worked
              hard to build.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#packages">Explore packages <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#contact">Tell me what you need <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true"><span>UI</span><span>JS</span><span>✦</span></div>
              <p><strong>6 years in IT</strong><br />Building and caring for the web</p>
            </div>
          </div>
          <HeroArtwork />
          <a className="scroll-hint" href="#services"><span /> SCROLL TO EXPLORE</a>
        </section>
        <Services />
        <Packages onSelectPackage={setSelectedPackage} />
        <About />
        <Process />
        <Contact
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
          formFeedback={formFeedback}
          onSubmit={handleSubmit}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
