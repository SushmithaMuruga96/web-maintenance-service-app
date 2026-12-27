import "./HeroArtwork.css";
import { useFestivalTheme } from "./FestivalTheme.jsx";

function HeroArtwork() {
  const festival = useFestivalTheme();
  return (
    <div className="hero-art" role="img" aria-label={festival ? `Website dashboard illustration celebrating ${festival.label}` : "Illustration of a website performance dashboard"}>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      {festival && (
        <div className={`festival-banner festival-motion-${festival.motion}`}>
          <div className="festival-atmosphere" aria-hidden="true">
            {festival.motes.map((mote, index) => <span key={`${mote}-${index}`}>{mote}</span>)}
          </div>
          <span className="festival-symbol" aria-hidden="true">{festival.bannerSymbol ?? festival.symbol}</span>
          <span className="festival-greeting">{festival.greeting}</span>
        </div>
      )}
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
            <div className="mock-image"><span aria-hidden="true">{festival?.symbol ?? "✳"}</span></div>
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

export default HeroArtwork;


