import './Hero.css';

const heroBackground = `${process.env.PUBLIC_URL}/images/Header-Banner-watermark-scaled.png`;

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBackground})` }} aria-label="Introduction">
      <div className="hero__content">
        <h1 className="hero__title">
          Expert Legal Care. <span className="hero__accent">Personally Delivered.</span>
        </h1>
        <a className="btn-primary hero__cta" href="#contact-form">
          Let&apos;s Connect
        </a>
      </div>
    </section>
  );
}

export default Hero;
