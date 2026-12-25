import { skills } from "../data/siteContent.js";
import "./About.css";

function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="about-visual">
        <div className="about-photo">
          <div className="photo-orbit" />
          <div className="photo-initials">SM<span>.</span></div>
          <div className="photo-sticker">MADE WITH<br />CARE <span>✳</span></div>
        </div>
        <div className="experience-tag"><strong>5<span>+</span></strong><small>years building<br />for the web</small></div>
      </div>
      <div className="about-copy">
        <div className="eyebrow">A LITTLE ABOUT ME</div>
        <h2>Hi, I’m Sushmitha.<br /><span>Your website’s<br />new favourite person.</span></h2>
        <p className="about-lead">I’m a website developer with 6 years in IT and 5 years focused on web development.</p>
        <p>
          I’ve worked across teams to fix bugs, build features, optimise code, integrate third-party plugins,
          maintain websites and deploy applications to production. I’ve contributed to 10+ projects across
          e-commerce, data visualisation, government and manufacturing.
        </p>
        <div className="skill-label">TOOLS I WORK WITH</div>
        <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        <a className="text-link about-link" href="https://my-portfolio-app-vercel.vercel.app/" target="_blank" rel="noreferrer">
          Take a look at my portfolio <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default About;
