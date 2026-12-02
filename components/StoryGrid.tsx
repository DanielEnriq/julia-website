"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { StoryIndexEntry } from "./StoryCard";
import { OAG_OUTLET, stories, type Story } from "../content/stories";

type OutletId = "oag" | "npr" | "wsn";

const outlets: { id: OutletId; label: string; indexLabel: string; title: string; subtitle?: string }[] = [
  { id: "oag", label: "OAG", indexLabel: "Attorney General", title: OAG_OUTLET },
  { id: "npr", label: "NPR", indexLabel: "Radio Catskill", title: "NPR Radio Catskill", subtitle: "Reporter & Producer" },
  { id: "wsn", label: "WSN", indexLabel: "Washington Square News", title: "Washington Square News", subtitle: "Culture Editor" },
];

const outletGroups = outlets.map((outlet) => ({
  ...outlet,
  stories: stories
    .filter((story) => story.outlet === outlet.title)
    .sort((first, second) => second.date.localeCompare(first.date)),
}));

/* ---------- Section Component ---------- */

function StorySection({
  id,
  title,
  subtitle,
  stories,
}: {
  id: OutletId;
  title: string;
  subtitle?: string;
  stories: Story[];
}) {
  return (
    <section id={id} className="story-section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="story-section-header">
          <h3 id={`${id}-title`}>{title}</h3>
          {subtitle && (
            <p className="story-section-subtitle">{subtitle}</p>
          )}
        </header>

        <ul className="story-index-list" role="list">
          {stories.map((story) => (
            <StoryIndexEntry key={story.id} story={story} outletRole={subtitle} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Main Grid ---------- */

export default function StoryGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  const [activeOutlet, setActiveOutlet] = useState<OutletId | null>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const sections = Array.from(grid.querySelectorAll<HTMLElement>(".story-section"));
    const firstHeading = sections[0]?.querySelector(".story-section-header h3");
    let frame = 0;

    function updateActiveOutlet() {
      const readingLine = window.innerHeight / 2;

      if (firstHeading) {
        const { top, height } = firstHeading.getBoundingClientRect();
        if (top + height / 2 > readingLine) {
          setActiveOutlet(null);
          return;
        }
      }

      const section = sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= readingLine && readingLine < bottom;
      });

      setActiveOutlet(section ? (section.id as OutletId) : null);
    }

    function scheduleUpdate() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveOutlet();
      });
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(grid);
    sections.forEach((section) => resizeObserver.observe(section));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section id="story-index" aria-labelledby="story-index-title">
      <header className="container story-index-header">
        <h2 id="story-index-title">All stories</h2>
        <nav className="story-index-jump" aria-label="Jump to an outlet">
          {outletGroups.map(({ id, indexLabel, title, stories }) => (
            <a key={id} href={`#${id}`} aria-label={`${title}, ${stories.length} stories`}>
              {indexLabel}
              <span aria-hidden="true">{stories.length}</span>
            </a>
          ))}
        </nav>
      </header>

      <div ref={gridRef} className="story-grid">
        <div className="story-section-rail">
          <div
            className="story-section-rail-inner"
            data-visible={activeOutlet !== null}
          >
            <nav className="story-section-indicator" aria-label="Portfolio sections">
              {outlets.map(({ id, label, title }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-label={title}
                  aria-current={activeOutlet === id ? "location" : undefined}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="story-section-rail-track" aria-hidden="true">
              <motion.div
                className="story-section-rail-fill"
                style={{ scaleY }}
              />
            </div>
          </div>
        </div>

        {outletGroups.map(({ id, title, subtitle, stories }) => (
          <StorySection
            key={id}
            id={id}
            title={title}
            subtitle={subtitle}
            stories={stories}
          />
        ))}
      </div>
    </section>
  );
}
