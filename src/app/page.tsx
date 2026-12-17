"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { content } from "@/data/content";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M3.3 8h9.4m-4-4 4 4-4 4" />
    </svg>
  );
}

function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 38 38" fill="none">
      <path d="M19 3.5v31M3.5 19h31M8.04 8.04l21.92 21.92m0-21.92L8.04 29.96" />
      <circle cx="19" cy="19" r="8.2" />
      <circle cx="19" cy="19" r="2" />
    </svg>
  );
}

function Countdown() {
  const [remaining, setRemaining] = useState<number[] | null>(null);
  const units = ["Days", "Hours", "Minutes", "Seconds"];

  useEffect(() => {
    const timer = window.setInterval(() => {
      const difference = Math.max(
        0,
        new Date(content.hero.eventDate).getTime() - Date.now(),
      );
      setRemaining([
        Math.floor(difference / 86_400_000),
        Math.floor((difference / 3_600_000) % 24),
        Math.floor((difference / 60_000) % 60),
        Math.floor((difference / 1_000) % 60),
      ]);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown-panel">
      <div className="countdown-heading">
        <div>
          <span className="micro-label">{content.hero.eventLabel}</span>
          <h2>{content.hero.eventName}</h2>
        </div>
        <span className="live-dot" aria-hidden="true" />
      </div>
      <div
        className="countdown-units"
        aria-label={
          remaining
            ? remaining
                .map((value, index) => `${value} ${units[index].toLowerCase()}`)
                .join(", ")
            : "Countdown loading"
        }
      >
        {units.map((unit, index) => (
          <div className="countdown-unit" key={unit} aria-hidden="true">
            <span className="countdown-value">
              {remaining ? String(remaining[index]).padStart(2, "0") : "--"}
            </span>
            <span className="countdown-label">{unit}</span>
          </div>
        ))}
      </div>
      <p className="countdown-note">{content.hero.eventNote}</p>
    </div>
  );
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = content.timeline[activeStage];

  function handleStageKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % content.timeline.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + content.timeline.length) % content.timeline.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = content.timeline.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveStage(nextIndex);
    document.getElementById(`stage-tab-${nextIndex}`)?.focus();
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${content.team} home`}>
          <span className="brand-mark">
            <Mark />
          </span>
          <span className="brand-copy">
            <strong>NSU CEC</strong>
            <span>LOGISTICS / OPERATIONS</span>
          </span>
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#join">
          Join the team <ArrowIcon />
        </a>
      </header>

      <section className="hero section-shell" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            {content.hero.kicker}
          </p>
          <h1 id="hero-title">
            {content.hero.title}
            <br />
            <span>{content.hero.accent}</span>
          </h1>
          <p className="hero-description">{content.hero.description}</p>
          <a className="button button-primary" href="#about">
            Meet the operations team <ArrowIcon />
          </a>
          <div className="status-row" aria-label="Team status placeholders">
            {content.statuses.map((status) => (
              <div className="status-chip" key={status.label}>
                <span className="status-indicator" aria-hidden="true" />
                <span className="status-label">{status.label}</span>
                <span className="status-value">{status.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="radar" aria-hidden="true">
            <span className="radar-ring radar-ring-one" />
            <span className="radar-ring radar-ring-two" />
            <span className="radar-ring radar-ring-three" />
            <span className="radar-cross radar-cross-horizontal" />
            <span className="radar-cross radar-cross-vertical" />
            <span className="radar-sweep" />
            <span className="radar-center" />
            <span className="radar-point radar-point-one" />
            <span className="radar-point radar-point-two" />
          </div>
          <div className="visual-caption">
            <span>OPS / CONTROL ROOM</span>
            <span>READY WHEN YOU ARE</span>
          </div>
          <Countdown />
        </div>
        <span className="hero-index" aria-hidden="true">
          FIELD NOTES — 01
        </span>
      </section>

      <section className="about-section section-shell section-grid" id="about">
        <p className="eyebrow section-eyebrow">{content.about.eyebrow}</p>
        <div className="about-content">
          <h2 className="section-title">{content.about.title}</h2>
          <p className="section-lead">{content.about.description}</p>
          <p className="placeholder-note">{content.about.note}</p>
        </div>
        <div className="about-stamp" aria-hidden="true">
          <span>PLAN</span>
          <Mark />
          <span>PREPARE · DELIVER</span>
        </div>
      </section>

      <section className="responsibilities-section section-shell" id="responsibilities">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-eyebrow">02 / What we do</p>
            <h2 className="section-title">Details make the day.</h2>
          </div>
          <p className="section-aside">
            A practical crew, covering the full journey from first plan to final
            pack-down.
          </p>
        </div>
        <div className="responsibility-grid">
          {content.responsibilities.map((item) => (
            <article className="responsibility-card" key={item.number}>
              <div className="card-topline">
                <span className="card-number">{item.number}</span>
                <span className={`duty-icon duty-icon-${item.icon}`} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="card-rule" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="timeline-section" id="timeline">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">03 / The operation</p>
              <h2 className="section-title">From first note to all clear.</h2>
            </div>
            <p className="section-aside">
              Select a stage to see the kind of work that keeps the day on track.
            </p>
          </div>
          <div className="timeline-track" role="tablist" aria-label="Event stages">
            {content.timeline.map((item, index) => (
              <button
                aria-controls="stage-details"
                aria-selected={activeStage === index}
                className={`stage-tab${activeStage === index ? " is-active" : ""}`}
                id={`stage-tab-${index}`}
                key={item.code}
                onClick={() => setActiveStage(index)}
                onKeyDown={(event) => handleStageKeyDown(event, index)}
                role="tab"
                type="button"
              >
                <span className="stage-node" aria-hidden="true">
                  <span />
                </span>
                <span className="stage-code">{item.code}</span>
                <span className="stage-label">{item.label}</span>
              </button>
            ))}
          </div>
          <div
            aria-labelledby={`stage-tab-${activeStage}`}
            className="stage-details"
            id="stage-details"
            role="tabpanel"
            tabIndex={0}
          >
            <div className="stage-intro">
              <span className="micro-label">CURRENT STAGE / {stage.code}</span>
              <h3>{stage.label}</h3>
              <p>{stage.description}</p>
            </div>
            <ul className="task-list">
              {stage.tasks.map((task) => (
                <li key={task}>
                  <span aria-hidden="true">↗</span>
                  {task}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="missions-section section-shell" id="missions">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-eyebrow">04 / The logbook</p>
            <h2 className="section-title">Completed missions.</h2>
          </div>
          <p className="section-aside">
            A spot for the moments and milestones the team makes happen.
          </p>
        </div>
        <div className="mission-grid">
          {content.missions.map((mission, index) => (
            <article className="mission-card" key={`${mission.title}-${index}`}>
              <div className="mission-art" aria-hidden="true">
                <span className="mission-orbit" />
                <span className="mission-mark">{String(index + 1).padStart(2, "0")}</span>
                <span className="mission-coordinate">FIELD / LOG</span>
              </div>
              <div className="mission-copy">
                <span className="micro-label">{mission.tag}</span>
                <h3>{mission.title}</h3>
                <p>{mission.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="team-section section-shell" id="team">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-eyebrow">05 / People on the ground</p>
            <h2 className="section-title">One crew. Many moving parts.</h2>
          </div>
          <p className="section-aside">
            Meet the roles that keep the operation connected. Add names when
            they are ready to share.
          </p>
        </div>
        <div className="roster-list">
          {content.roster.map((person, index) => (
            <article className="roster-card" key={`${person.role}-${index}`}>
              <span className="roster-avatar" aria-hidden="true">
                <Mark />
              </span>
              <div className="roster-info">
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
              <span className="roster-status">NAME PLACEHOLDER</span>
            </article>
          ))}
        </div>
      </section>

      <section className="join-section section-shell" id="join">
        <div className="join-panel">
          <div className="join-grid-mark" aria-hidden="true">
            <Mark />
          </div>
          <div className="join-copy">
            <p className="eyebrow">06 / Join the operation</p>
            <h2>{content.join.title}</h2>
            <p>{content.join.description}</p>
          </div>
          <div className="contact-block" id="contact-details">
            <span className="micro-label">{content.join.contactLabel}</span>
            <p>{content.join.contact}</p>
            <span className="placeholder-note">{content.join.note}</span>
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand footer-brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">
            <Mark />
          </span>
          <span className="brand-copy">
            <strong>NSU CEC</strong>
            <span>LOGISTICS / OPERATIONS</span>
          </span>
        </a>
        <p>Built for the details that make a great event.</p>
        <a href="#top" className="back-to-top">
          Back to top <ArrowIcon />
        </a>
      </footer>
    </main>
  );
}
