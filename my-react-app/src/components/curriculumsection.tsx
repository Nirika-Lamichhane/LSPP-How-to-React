import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CurriculumModule {
  id: number;
  timeRange: string;
  title: string;
  duration: string;
  topics: string[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const curriculumModules: CurriculumModule[] = [
  {
    id: 1,
    timeRange: "00:00 – 00:15",
    title: "Foundations & JSX",
    duration: "15 min",
    topics: [
      "What is React & why it matters",
      "JSX syntax & differences from HTML",
      "Creating your first component",
      "Rendering to the DOM",
    ],
  },
  {
    id: 2,
    timeRange: "00:15 – 00:35",
    title: "Components & Props",
    duration: "20 min",
    topics: [
      "Functional components",
      "Passing and receiving props",
      "Props destructuring",
      "Component composition",
    ],
  },
  {
    id: 3,
    timeRange: "00:35 – 01:05",
    title: "State & useState",
    duration: "30 min",
    topics: [
      "What is state and why it exists",
      "useState hook syntax",
      "Updating state correctly",
      "Re-renders and UI sync",
    ],
  },
  {
    id: 4,
    timeRange: "01:05 – 01:25",
    title: "Event Handling",
    duration: "20 min",
    topics: [
      "onClick, onChange, onSubmit",
      "Synthetic events in React",
      "Passing handlers as props",
      "Preventing default behavior",
    ],
  },
  {
    id: 5,
    timeRange: "01:25 – 01:45",
    title: "useEffect & Lifecycle",
    duration: "20 min",
    topics: [
      "What useEffect does",
      "Dependency array explained",
      "Fetching data on mount",
      "Cleanup functions",
    ],
  },
  {
    id: 6,
    timeRange: "01:45 – 02:00",
    title: "Capstone Project",
    duration: "15 min",
    topics: [
      "Build a mini task tracker",
      "Combine state + events",
      "Render a dynamic list",
      "Ship your first React app",
    ],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

interface ModuleCardProps {
  module: CurriculumModule;
  isActive: boolean;
  onClick: (id: number) => void;
}

function ModuleCard({ module, isActive, onClick }: ModuleCardProps) {
  return (
    <button
      onClick={() => onClick(module.id)}
      className={`module-card ${isActive ? "module-card--active" : ""}`}
      aria-expanded={isActive}
    >
      <span className="module-card__time">{module.timeRange}</span>
      <h3 className="module-card__title">{module.title}</h3>
      <span className="module-card__duration">
        <ClockIcon />
        {module.duration}
      </span>
    </button>
  );
}

interface DetailPanelProps {
  module: CurriculumModule;
}

function DetailPanel({ module }: DetailPanelProps) {
  return (
    <div className="detail-panel" role="region" aria-label={`${module.title} topics`}>
      <h4 className="detail-panel__heading">
        {module.title} — Topics Covered
      </h4>
      <ul className="detail-panel__list">
        {module.topics.map((topic, index) => (
          <li key={index} className="detail-panel__item">
            <ArrowIcon />
            {topic}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Icon helpers ─────────────────────────────────────────────────────────────

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function CurriculumSection() {
  const [activeModuleId, setActiveModuleId] = useState<number | null>(null);

  const handleCardClick = (id: number) => {
    // Toggle: clicking the same card collapses it
    setActiveModuleId((prev) => (prev === id ? null : id));
  };

  const activeModule = curriculumModules.find((m) => m.id === activeModuleId);

  return (
    <>
      <style>{styles}</style>

      <section id="curriculum" className="curriculum-section">
        {/* Header */}
        <div className="curriculum-section__header">
          <p className="curriculum-section__eyebrow">
            <span className="eyebrow-icon" aria-hidden="true">⊞</span>
            SESSION AGENDA
          </p>
          <h2 className="curriculum-section__headline">Your 2-Hour Roadmap</h2>
          <p className="curriculum-section__subhead">
            Click any module to see what you'll learn. Structured for beginners
            with zero React experience.
          </p>
        </div>

        {/* Card Grid */}
        <div className="module-grid" role="list">
          {curriculumModules.map((module) => (
            <div key={module.id} role="listitem">
              <ModuleCard
                module={module}
                isActive={activeModuleId === module.id}
                onClick={handleCardClick}
              />
            </div>
          ))}
        </div>

        {/* Detail Panel — shown below grid when a card is active */}
        {activeModule && <DetailPanel module={activeModule} />}
      </section>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = `
  /* ── Reset / base ── */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .curriculum-section {
    background-color: #0d0d0f;
    color: #f0f0f5;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    padding: 64px 24px 80px;
    max-width: 900px;
    margin: 0 auto;
  }

  /* ── Header ── */
  .curriculum-section__header {
    margin-bottom: 40px;
  }

  .curriculum-section__eyebrow {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7c6af7;
    margin-bottom: 14px;
  }

  .eyebrow-icon {
    font-size: 14px;
  }

  .curriculum-section__headline {
    font-size: clamp(28px, 5vw, 42px);
    font-weight: 700;
    line-height: 1.15;
    color: #ffffff;
    margin-bottom: 14px;
  }

  .curriculum-section__subhead {
    font-size: 15px;
    color: #9898aa;
    line-height: 1.6;
    max-width: 540px;
  }

  /* ── Grid ── */
  .module-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin-bottom: 0;
  }

  @media (max-width: 560px) {
    .module-grid {
      grid-template-columns: 1fr;
    }
  }

  /* ── Card ── */
  .module-card {
    width: 100%;
    text-align: left;
    background-color: #18181f;
    border: 1.5px solid #2a2a35;
    border-radius: 14px;
    padding: 22px 20px 20px;
    cursor: pointer;
    transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.12s ease;
    display: flex;
    flex-direction: column;
    gap: 8px;
    appearance: none;
    -webkit-appearance: none;
  }

  .module-card:hover {
    border-color: #5a4fcf;
    background-color: #1c1c26;
    transform: translateY(-1px);
  }

  .module-card:focus-visible {
    outline: 2px solid #7c6af7;
    outline-offset: 3px;
  }

  /* Active state — matches screenshot purple highlight */
  .module-card--active {
    border-color: #7c6af7;
    background-color: #1a1535;
  }

  .module-card--active:hover {
    background-color: #1f1a40;
  }

  .module-card__time {
    font-size: 12px;
    font-weight: 600;
    color: #7c6af7;
    letter-spacing: 0.02em;
  }

  .module-card__title {
    font-size: 17px;
    font-weight: 600;
    color: #f0f0f5;
    line-height: 1.3;
  }

  .module-card__duration {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    color: #7a7a8c;
    margin-top: 2px;
  }

  /* ── Detail Panel ── */
  .detail-panel {
    margin-top: 20px;
    background-color: #18181f;
    border: 1.5px solid #2a2a35;
    border-radius: 14px;
    padding: 28px 28px 26px;
    animation: panelFadeIn 0.2s ease;
  }

  @keyframes panelFadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .detail-panel__heading {
    font-size: 17px;
    font-weight: 600;
    color: #f0f0f5;
    margin-bottom: 20px;
  }

  .detail-panel__list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .detail-panel__item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 15px;
    color: #c8c8d8;
    line-height: 1.4;
  }

  .detail-panel__item svg {
    color: #7c6af7;
    flex-shrink: 0;
  }
`;