export default function SectionHeading({ eyebrow, title, accent, intro }) {
  return <div className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title} <span>{accent}</span></h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>;
}
