import { useCallback, useEffect, useState } from 'react';
import { testimonials } from '../../data/content';
import './Testimonials.css';

function getSlidesPerView() {
  if (window.innerWidth <= 767) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView);

  const maxIndex = Math.max(0, testimonials.length - slidesPerView);

  const goTo = useCallback(
    (index) => {
      if (maxIndex === 0) {
        setActiveIndex(0);
        return;
      }
      if (index < 0) {
        setActiveIndex(maxIndex);
        return;
      }
      if (index > maxIndex) {
        setActiveIndex(0);
        return;
      }
      setActiveIndex(index);
    },
    [maxIndex]
  );

  useEffect(() => {
    const onResize = () => setSlidesPerView(getSlidesPerView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (activeIndex > maxIndex) {
      setActiveIndex(maxIndex);
    }
  }, [activeIndex, maxIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  const trackOffset =
    activeIndex === 0
      ? 'none'
      : `translateX(calc(-1 * ${activeIndex} * ((100% + var(--testimonials-gap)) / ${slidesPerView})))`;

  return (
    <section className="testimonials" aria-label="Client testimonials">
      <div className="container testimonials__container">
        <h2 className="section-heading testimonials__heading">
          Heard <span className="highlight">&amp; Trusted</span>
        </h2>

        <div className="testimonials__carousel">
          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--prev"
            aria-label="Previous testimonial"
            onClick={() => goTo(activeIndex - 1)}
          >
            <svg viewBox="0 0 1000 1000" aria-hidden="true">
              <path d="M646 125C629 125 613 133 604 142L308 442C296 454 292 471 292 487 292 504 296 521 308 533L604 854C617 867 629 875 646 875 663 875 679 871 692 858 704 846 713 829 713 812 713 796 708 779 692 767L438 487 692 225C700 217 708 204 708 187 708 171 704 154 692 142 675 129 663 125 646 125Z" />
            </svg>
          </button>

          <div className="testimonials__viewport">
            <div
              className="testimonials__track"
              style={{
                '--slides-per-view': slidesPerView,
                transform: trackOffset,
              }}
            >
              {testimonials.map((item) => (
                <article key={item.name} className="testimonials__slide">
                  <div className="testimonials__bubble">
                    <p
                      className="testimonials__quote"
                      dangerouslySetInnerHTML={{ __html: item.text }}
                    />
                  </div>
                  <footer className="testimonials__author">
                    <cite>
                      <span className="testimonials__name">{item.name}</span>
                      <span className="testimonials__role">{item.title}</span>
                    </cite>
                  </footer>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--next"
            aria-label="Next testimonial"
            onClick={() => goTo(activeIndex + 1)}
          >
            <svg viewBox="0 0 1000 1000" aria-hidden="true">
              <path d="M696 533C708 521 713 504 713 487 713 471 708 454 696 446L400 146C388 133 375 125 354 125 338 125 325 129 313 142 300 154 292 171 292 187 292 204 296 221 308 233L563 492 304 771C292 783 288 800 288 817 288 833 296 850 308 863 321 871 338 875 354 875 371 875 388 867 400 854L696 533Z" />
            </svg>
          </button>
        </div>

        <div className="testimonials__dots" role="tablist" aria-label="Testimonial slides">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={`testimonials__dot ${index === activeIndex ? 'testimonials__dot--active' : ''}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
