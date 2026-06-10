import './Journey.css';

function Journey() {
  return (
    <section className="journey" id="our-journey">
      <div className="e-con-inner">
        <h2 className="section-heading journey__heading">
          Our <span className="highlight">Journey</span>
        </h2>

        <div className="journey__timeline journey__timeline--desktop">
          <img
            src="/images/Timeline-2025.svg"
            alt="Rapelas Attorneys timeline"
            width="1148"
            height="179"
          />
        </div>

        <div className="journey__timeline journey__timeline--mobile">
          <img
            src="/images/Timeline-mobile-latest-2025.svg"
            alt="Our Journey"
            width="766"
            height="1024"
          />
        </div>
      </div>
    </section>
  );
}

export default Journey;
