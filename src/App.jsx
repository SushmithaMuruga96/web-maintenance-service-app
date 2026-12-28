import { useEffect, useState } from "react";
import "../styles.css";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FestivalTheme from "./components/FestivalTheme.jsx";
import Header from "./components/Header.jsx";
import HeroArtwork from "./components/HeroArtwork.jsx";
import Packages from "./components/Packages.jsx";
import Process from "./components/Process.jsx";
import Services from "./components/Services.jsx";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbgywlrr";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [formFeedback, setFormFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setFormFeedback("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) throw new Error("Formspree rejected the submission");

      setFormFeedback("Thanks! Your enquiry has been sent.");
      form.reset();
      setSelectedPackage("");
    } catch {
      setFormFeedback("Sorry, your enquiry could not be sent. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <FestivalTheme>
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
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      </main>
      <Footer />
    </>
    </FestivalTheme>
  );
}

export default App;
