import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { profile, skillGroups } from "../data/profile";
export default function About({ t }) {
  return <section id="about" className="wrap page-section">
    <Reveal><SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} accent={t.about.accent} /></Reveal>
    <div className="about-grid">
      <Reveal className="panel about-intro">
        <div className="code-mark" aria-hidden="true">&lt;/&gt;</div>
        <p className="about-copy">{t.about.intro}</p>
        <div className="experience-dates">
          <div><strong>{profile.learningSince}</strong><span>{t.about.since}</span></div>
          <div><strong>{profile.workingSince}</strong><span>{t.about.professional}</span></div>
        </div>
      </Reveal>
      <Reveal className="panel location-panel" delay={0.08}>
        <div className="orbital-globe" aria-hidden="true"><i /><i /><i /><span /></div>
        <p className="eyebrow">{t.about.timezone}</p><strong className="zone">{t.about.zone}</strong>
        <h3>{t.about.location}</h3><p>{t.about.remote}</p>
      </Reveal>
      <Reveal className="panel approach-panel" delay={0.12}>
        <span className="spark" aria-hidden="true">✳</span>
        <div><h3>{t.about.approach}</h3><p>{t.about.approachText}</p></div>
      </Reveal>
    </div>
    <Reveal className="stack-block">
      <div className="stack-heading"><h3>{t.about.stack}</h3><p>{t.about.stackIntro}</p></div>
      <div className="stack-groups">{skillGroups.map(({ key, items }) => <div className="skill-group" key={key}>
        <h4>{t.about[key]}</h4><ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}</div>
    </Reveal>
  </section>;
}
