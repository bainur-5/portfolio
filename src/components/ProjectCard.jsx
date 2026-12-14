import { useRef, useEffect, useState } from "react";
import { categories, labels } from "../data/projects";
function Info({ p, locale, details = false }) {
  const l = labels[locale];
  return (
    <div className="project-content">
      <p className="eyebrow">
        {categories[p.groups[0]][locale === "ru" ? 0 : 1]}
      </p>
      <h3 id={details ? "case-title" : undefined}>{p.title}</h3>
      <p className="project-description">{p[locale][0]}</p>
      {details && <p className="case-copy">{p[locale][1]}</p>}
      {p.tags.length > 0 && (
        <ul className="tags">
          {p.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <div className="project-action">
        {!details && <span>{l[0]} ↗</span>}
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            {l[1]} ↗
          </a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        )}
        {details && !p.url && !p.github && (
          <a
            href="#contact"
            onClick={(e) => e.currentTarget.closest("dialog").close()}
          >
            {l[9]} ↗
          </a>
        )}
      </div>
    </div>
  );
}
export default function ProjectCard({ p, locale, select }) {
  return (
    <article className="project-card">
      <button
        className="case-open"
        aria-label={labels[locale][0] + " · " + p.title}
        aria-haspopup="dialog"
        onClick={() => select(p)}
      />
      {p.images.length > 0 && (
        <div className="cover">
          <img
            loading="lazy"
            decoding="async"
            src={"/work/" + p.images[0] + "-sm.webp"}
            alt=""
            width="768"
            height="432"
          />
        </div>
      )}
      <Info p={p} locale={locale} />
    </article>
  );
}
export function Details({ p, locale, close }) {
  const ref = useRef(null),
    [index, set] = useState(0),
    [zoom, toggle] = useState(false);
  const l = labels[locale],
    n = p.images.length,
    src = p.images[index];
  function step(d) {
    set((i) => (i + d + n) % n);
  }
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={zoom ? "zoom" : ""}
      aria-label={p.title}
      onClose={(e) => {
        if (!e.target.open) close();
      }}
      onCancel={(e) => {
        if (zoom) {
          e.preventDefault();
          toggle(false);
        }
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      onKeyDown={(e) => {
        if (n > 1 && ["ArrowRight", "ArrowLeft"].includes(e.key))
          step(e.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div>
        <header>
          <strong>{p.title}</strong>
          <button aria-label={l[2]} onClick={() => ref.current.close()}>
            ×
          </button>
        </header>
        {src && (
          <>
            <button
              key={src}
              className="screen"
              aria-label={zoom ? l[6] : l[3]}
              onClick={() => toggle(!zoom)}
            >
              <img
                src={"/work/" + src + ".webp"}
                alt={p.title + " · " + l[12] + " " + (index + 1)}
              />
              <span>{zoom ? "−" : "+"}</span>
            </button>
            <div className="gallery">
              <small>
                {/^(case|orig)/.test(src)
                  ? l[7]
                  : src === "player"
                    ? l[10]
                    : p.id === "kancha"
                      ? "kancha.kg"
                      : l[8]}
              </small>
              {n > 1 && (
                <>
                  <button aria-label={l[4]} onClick={() => step(-1)}>
                    ←
                  </button>
                  <span aria-live="polite">
                    {index + 1}/{n}
                  </span>
                  <button aria-label={l[5]} onClick={() => step(1)}>
                    →
                  </button>
                </>
              )}
            </div>
          </>
        )}
        {!zoom && <Info p={p} locale={locale} details />}
      </div>
    </dialog>
  );
}
