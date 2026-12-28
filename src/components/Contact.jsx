import { packages } from "../data/siteContent.js";
import "./Contact.css";

function Contact({
  selectedPackage,
  onPackageChange,
  formFeedback,
  isSubmitting,
  onSubmit,
}) {
  return (
    <section className="contact section-wrap" id="contact">
      <div className="contact-copy">
        <div className="eyebrow">LET’S MAKE YOUR WEBSITE BETTER</div>
        <h2>
          Tell me what
          <br />
          you <span>need.</span>
        </h2>
        <p>
          Have a bug, a big idea or just a question? Leave a few details and
          we’ll figure out the next step together.
        </p>
        <div className="contact-note">
          <span>✳</span>
          <p>
            No pressure. Just a friendly conversation
            <br />
            and a plan that makes sense for you.
          </p>
        </div>
      </div>
      <form
        className="contact-form"
        onSubmit={onSubmit}
        aria-busy={isSubmitting}
      >
        <div className="form-row">
          <label>
            Your name
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              required
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Phone number <span className="optional">(optional)</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+971 50 123 4567"
            />
          </label>
          <label>
            Interested in <span className="optional">(optional)</span>
            <select
              name="package"
              value={selectedPackage}
              onChange={(event) => onPackageChange(event.target.value)}
            >
              <option value="">Choose a package</option>
              {packages.map((item) => (
                <option key={item.title} value={item.title}>
                  {item.title}
                </option>
              ))}
              <option value="Custom project">Custom project</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>
        </div>
        <label>
          Anything else I should know?{" "}
          <span className="optional">(optional)</span>
          <textarea
            name="comments"
            rows="4"
            placeholder="Tell me a little about your website or what you’re looking to build…"
          />
        </label>
        <button
          className="button button-dark submit-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending…" : "Send enquiry"}{" "}
          <span aria-hidden="true">😊</span>
        </button>
        <p className="form-feedback" role="status" aria-live="polite">
          {formFeedback}
        </p>
        {/* <p className="form-disclaimer">Your enquiry is submitted to Formspree for delivery to the inbox configured for this form.</p> */}
      </form>
    </section>
  );
}

export default Contact;
