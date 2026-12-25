import { services } from "../data/siteContent.js";
import "./Services.css";

function Services() {
  return (
    <section className="services section-wrap" id="services">
      <div className="section-heading">
        <div>
          <div className="eyebrow">HOW I CAN HELP</div>
          <h2>More than just<br />keeping the lights on.</h2>
        </div>
        <p>From the quick fix you need today to the next big idea you want to bring to life.</p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className={`service-icon ${service.iconClass}`}>{service.icon}</span>
            <span className="card-number">{service.number}</span>
            <h3>{service.title.map((line, index) => (
              <span key={line}>{line}{index < service.title.length - 1 && <br />}</span>
            ))}</h3>
            <p>{service.description}</p>
            <a href={service.href}>{service.link} <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
