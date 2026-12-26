import { EXPERIENCE, TOOLKIT } from '../data/projects';

export function About({ reveal }) {
  return (
    <section id="about" className="about-section">
      <div data-reveal-id="about-block" style={reveal('about-block')}>
        <h2 className="overline">(02) ABOUT</h2>
        <p className="about-statement">
          I'm a frontend engineer in Bengaluru, currently at Sumeru Inc. I build for web and mobile
          with React, Next.js, TypeScript, and React Native, most recently Aviary, a budgeting app on
          both. I care most about interfaces that feel instant.
        </p>
      </div>
      <div data-reveal-id="about-experience" style={reveal('about-experience')}>
        <h3 className="overline">EXPERIENCE</h3>
        <ul className="about-list">
          {EXPERIENCE.map(({ when, what }) => (
            <li key={when}>
              <span className="about-list-key">{when}</span>
              <span className="about-list-value">{what}</span>
            </li>
          ))}
        </ul>
      </div>
      <div data-reveal-id="about-skills" style={reveal('about-skills')}>
        <h3 className="overline">SKILLS</h3>
        <ul className="about-list">
          {Object.entries(TOOLKIT).map(([group, items]) => (
            <li key={group}>
              <span className="about-list-key">{group}</span>
              <span className="about-list-value">{items.join(', ')}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
