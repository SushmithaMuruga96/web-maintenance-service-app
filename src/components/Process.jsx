import { processSteps } from "../data/siteContent.js";
import "./Process.css";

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

export default Process;


