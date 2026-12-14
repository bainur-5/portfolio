import { useState } from "react";
import { projects, categories, labels } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import ProjectCard, { Details } from "../components/ProjectCard";
import Reveal from "../components/Reveal";
export default function Projects({ locale, t }) {
  const [filter, setFilter] = useState("all"),
    [expanded, expand] = useState(false),
    [selected, select] = useState(null);
  const lang = locale === "ru" ? 0 : 1;
  const list = projects.filter(
    (p) => filter === "all" || p.groups.includes(filter),
  );
  return (
    <section id="work" className="wrap page-section">
      <Reveal>
        <SectionHeading {...t.work} />
      </Reveal>
      <div className="filters">
        {Object.entries(categories).map(([key, title]) => (
          <button
            key={key}
            aria-pressed={filter === key}
            onClick={() => {
              setFilter(key);
              expand(true);
            }}
          >
            {title[lang]}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {(expanded ? list : list.slice(0, 6)).map((p) => (
          <Reveal key={p.id}>
            <ProjectCard p={p} locale={locale} select={select} />
          </Reveal>
        ))}
      </div>
      <button
        className="button button-light more-work"
        onClick={() => {
          setFilter("all");
          expand(!expanded);
          if (expanded) document.getElementById("work").scrollIntoView();
        }}
      >
        {expanded
          ? labels[locale][6]
          : categories.all[lang] + " · " + projects.length}
      </button>
      {selected && (
        <Details p={selected} locale={locale} close={() => select(null)} />
      )}
    </section>
  );
}
