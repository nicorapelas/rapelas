import { memberships } from '../../data/content';
import './Members.css';

function Members() {
  return (
    <section className="members" id="qualifications">
      <div className="container">
        <h2 className="section-heading members__heading">
          A proud <span className="highlight">member</span> of
        </h2>
        <div className="members__grid">
          {memberships.map((org) => (
            <div key={org.name} className="members__item">
              <a
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="members__logo-link"
              >
                <img src={org.logo} alt={org.alt} className="members__logo" />
              </a>
              <p className="members__label">
                <a href={org.url} target="_blank" rel="noopener noreferrer">
                  {org.name}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Members;
