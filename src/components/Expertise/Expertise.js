import { expertiseAreas } from '../../data/content';
import './Expertise.css';

function Expertise() {
  return (
    <section className="expertise" id="our-expertise">
      <div className="container expertise__container">
        <h2 className="section-heading expertise__heading">
          Our <span className="highlight">Expertise</span>
        </h2>
        <div className="expertise__grid">
          {expertiseAreas.map((area) => (
            <article key={area.title} className="expertise__card">
              <img src={area.icon} alt="" width="144" height="144" className="expertise__icon" />
              <h3 className="expertise__title">{area.title}</h3>
              <p className="expertise__description">{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
