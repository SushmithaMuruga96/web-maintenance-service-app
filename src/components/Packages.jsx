import { packages } from "../data/siteContent.js";
import "./Packages.css";

function Packages({ onSelectPackage }) {
  function packageLink(packageName, className = "button button-outline") {
    return (
      <a className={className} href="#contact" onClick={() => onSelectPackage(packageName)}>
        {packageName === "Custom project" ? "Let’s talk" : "Choose this package"} <span aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <section className="packages section-wrap" id="packages">
      <div className="section-heading packages-heading">
        <div>
          <div className="eyebrow">STRAIGHTFORWARD SUPPORT</div>
          <h2>The right care.<br /><span>Clear from the start.</span></h2>
        </div>
        <p>Starting prices in AED for UAE-based clients. Final scope and quote are agreed before work begins.</p>
      </div>
      <div className="package-grid">
        {packages.map((item) => (
          <article className={`package-card${item.featured ? " package-featured" : ""}`} key={item.title}>
            {item.featured && <div className="featured-ribbon">THE ALL-ROUNDER</div>}
            <div className="package-topline"><span>{item.number}</span><span className="package-tag">{item.type}</span></div>
            <h3>{item.title}</h3>
            <p className="package-description">{item.description}</p>
            <div className="price">{item.price}<span>{item.priceSuffix}</span></div>
            <div className="price-note">{item.priceNote}</div>
            <hr />
            <ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            {packageLink(item.title, item.featured ? "button button-dark" : "button button-outline")}
          </article>
        ))}
      </div>
      <div className="custom-banner">
        <div className="custom-mark">✳</div>
        <div>
          <span>HAVE SOMETHING ELSE IN MIND?</span>
          <h3>Custom features or a brand-new website?</h3>
          <p>Let’s shape the right scope together. New websites start from AED 2,500, depending on requirements.</p>
        </div>
        {packageLink("Custom project", "button button-light")}
      </div>
      <p className="pricing-note">
        Prices are starting estimates in AED. Final quote depends on access, platform and project scope.
        Third-party subscriptions, hosting, major backend work and new features are quoted separately.
      </p>
    </section>
  );
}

export default Packages;
