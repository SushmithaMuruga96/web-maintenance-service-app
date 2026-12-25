import "./Brand.css";

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " footer-brand" : ""}`} href="#home" aria-label="IL Web Works home">
      <span className="brand-mark">il<span>.</span></span>
      <span className="brand-name">web works</span>
    </a>
  );
}

export default Brand;
