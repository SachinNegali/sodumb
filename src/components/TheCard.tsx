"use client";

import { Fragment, useEffect, useRef, useSyncExternalStore } from "react";
import type { PointerEvent } from "react";
import { contact, jobs, site, skills } from "@/content";

const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timeZone,
  hour: "numeric",
  minute: "2-digit",
});

// Re-render every 15s; the time string only changes once a minute.
const subscribeClock = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};
const getClock = () => timeFormat.format(new Date());
const getServerClock = () => ""; // static export: no time baked into the HTML

function LocalTime() {
  const time = useSyncExternalStore(subscribeClock, getClock, getServerClock);
  if (!time) return null;
  return (
    <>
      {" ("}
      <time aria-label={`Local time ${time} ${site.timeZoneLabel}`}>
        {time} {site.timeZoneLabel}
      </time>
      {")"}
    </>
  );
}

export default function TheCard() {
  const stageRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const reducedMotion = useRef(false);

  // Track prefers-reduced-motion (disables tilt).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedMotion.current = mq.matches;
      if (mq.matches && tiltRef.current)
        tiltRef.current.style.transform = "none";
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Card tilts toward the cursor (max ±9° Y, ±7° X); resets on leave.
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion.current) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const stage = stageRef.current;
      const tilt = tiltRef.current;
      if (!stage || !tilt) return;
      const r = stage.getBoundingClientRect();
      const nx = (clientX - r.left) / r.width - 0.5;
      const ny = (clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateY(${nx * 18}deg) rotateX(${-ny * 14}deg)`;
    });
  };

  const onPointerLeave = () => {
    cancelAnimationFrame(frame.current);
    if (tiltRef.current) tiltRef.current.style.transform = "none";
  };

  return (
    <main
      ref={stageRef}
      className="stage"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div ref={tiltRef} className="tilt">
        <article className="card">
          <div className="card-body">
            <div className="card-head">
              <h1 className="name">{site.name}</h1>
              <span className="role">{site.title}</span>
            </div>
            <ul className="card-bio">
              <li className="bio">{site.bio}</li>
              <li className="bio">{site.ownership}</li>
              <li className="bio">{site.bio2}</li>
              <li className="bio">{site.status}</li>
            </ul>
          </div>
          <div className="card-meta">
            <span>{site.availability}</span>
            <span>
              {site.location}
              <LocalTime />
            </span>
          </div>
        </article>
      </div>

      <section className="info">
        <nav className="contacts" aria-label="Contact">
          <a className="pill" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a className="pill" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
            {contact.phone}
          </a>
          {contact.links.map((l) => (
            <a
              key={l.href}
              className="pill"
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label}
            </a>
          ))}
          <a className="pill" href={site.resume} download>
            Résumé ↓
          </a>
        </nav>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="section-label">
          Work & Ventures
        </h2>
        {jobs.map((j) => (
          <article className="job" key={j.co.map((c) => c.name).join()}>
            <span className="dates">
              {j.dates}
              {j.location && `  [${j.location}]`}
            </span>
            <span className="co">
              {j.co.map((c, i) => (
                <Fragment key={c.href}>
                  {i > 0 && " & "}
                  <a href={c.href} target="_blank" rel="noopener noreferrer">
                    {c.name}
                  </a>
                </Fragment>
              ))}
            </span>
            <span className="title">{j.role}</span>
            <ul className="points">
              {j.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <span className="stack">{j.stack}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
