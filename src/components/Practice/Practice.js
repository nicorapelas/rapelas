import { practiceContent } from '../../data/content';
import './Practice.css';

function Practice() {
  return (
    <section className="practice" id="about-us">
      <div className="container practice__container">
        <h2 className="section-heading practice__heading">
          Our <span className="highlight">Practice</span>
        </h2>
        <div className="practice__body">
          {practiceContent.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p>
            <em>{practiceContent.emphasis}</em>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Practice;
