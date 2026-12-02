"use client";

import { useEffect, useRef, useState } from "react";
import { OAG_OUTLET, stories, type Story } from "../content/stories";
import StoryCard from "./StoryCard";

const outlets = [
  { id: "oag", short: "OAG", label: "Attorney General", title: OAG_OUTLET, role: "",
    first: ["oag-voting-by-mail", "oag-pennies-for-charity", "oag-weekly-recap"], leadCount: 2 },
  { id: "npr", short: "NPR", label: "Radio Catskill", title: "NPR Radio Catskill", role: "Reporter & Producer",
    first: ["catskill-planned-parenthood", "local-pharmacies"], leadCount: 1 },
  { id: "wsn", short: "WSN", label: "Washington Square News", title: "Washington Square News", role: "Culture Editor",
    first: ["transportation-accessibility"], leadCount: 1 },
].map(outlet => {
  const clips = stories.filter(story => story.outlet === outlet.title)
    .sort((a, b) => b.date.localeCompare(a.date));
  const pinned = outlet.first.flatMap(id => clips.filter(story => story.id === id));
  const ordered = [...pinned, ...clips.filter(story => !outlet.first.includes(story.id))];
  const columns = outlet.id === "oag" ? [] : [24, ...galleryColumns(ordered.slice(1))];
  return { ...outlet, clips: ordered, columns };
});

// Share a wider column with a long headline and balance the final four clips into pairs.
function galleryColumns(clips: Story[]) {
  const columns: number[] = [];
  while (columns.length < clips.length) {
    const remaining = clips.length - columns.length;
    if (remaining === 1) {
      columns.push(24);
    } else if (remaining === 2 || remaining === 4) {
      columns.push(12, 12);
    } else {
      const row = clips.slice(columns.length, columns.length + 3);
      const lengths = row.map(clip => clip.title.length);
      const longest = Math.max(...lengths);
      const needsSpace = longest > 1.5 * Math.min(...lengths);
      columns.push(...lengths.map((_, index) => needsSpace
        ? (index === lengths.indexOf(longest) ? 10 : 7)
        : 8));
    }
  }
  return columns;
}

export default function StoryGrid() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const sections = root.current?.querySelectorAll<HTMLElement>(".outlet");
    if (!sections) return;
    let arrival: Animation | undefined;
    const onOutletJump = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target === "_blank" || link.origin !== location.origin ||
          link.pathname !== location.pathname || link.search !== location.search) return;
      const section = Array.from(sections).find(section => link.hash === `#${section.id}`);
      arrival?.cancel();
      if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Draw for 160 ms, hold for 400 ms, then fade for 160 ms.
      arrival = section.querySelector(".outlet-arrival-rule")?.animate([
        { transform: "scaleX(0)", opacity: 1, easing: "ease-out" },
        { transform: "scaleX(1)", opacity: 1, offset: 160 / 720 },
        { transform: "scaleX(1)", opacity: 1, offset: 560 / 720, easing: "ease-out" },
        { transform: "scaleX(1)", opacity: 0 },
      ], 720);
    };
    document.addEventListener("click", onOutletJump, true);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        setActive(-1);
        return;
      }
      setActive(Array.from(sections).findIndex(section => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= line && bottom > line;
      }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      document.removeEventListener("click", onOutletJump, true);
      arrival?.cancel();
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <div id="story-index" ref={root} tabIndex={-1}>
      <header className="desk-index">
        <h2>Selected work</h2>
        <nav aria-label="Jump to an outlet">{outlets.map(outlet =>
          <a key={outlet.id} href={`#${outlet.id}`}>{outlet.label} <span>{outlet.clips.length}</span></a>)}</nav>
      </header>
      <nav className="desk-rail" aria-label="Portfolio sections" inert={active < 0}
        data-visible={active >= 0} style={{ "--outlet": Math.max(active, 0) } as React.CSSProperties}>
        {outlets.map((outlet, index) => <a key={outlet.id} href={`#${outlet.id}`}
          aria-label={`${outlet.short}, ${outlet.title}`} aria-current={active === index ? "location" : undefined}>{outlet.short}</a>)}
      </nav>
      {outlets.map(outlet => <section key={outlet.id} id={outlet.id} className="outlet"
        aria-labelledby={`${outlet.id}-title`} tabIndex={-1}>
        <header className="outlet-header">
          <h3 id={`${outlet.id}-title`}>{outlet.title}<span aria-hidden="true" className="outlet-arrival-rule" /></h3>
          {outlet.role && <p>{outlet.role}</p>}
        </header>
        <ul className="photo-gallery" aria-label={outlet.title}>
          {outlet.clips.map((story, index) => (
            <StoryCard key={story.id} story={story} inlinePhoto={story.format !== "Press release"}
              columns={outlet.columns[index]} lead={index < outlet.leadCount} outletRole={outlet.role} />
          ))}
        </ul>
        <a className="outlet-return" href="#story-index">All outlets ↑</a>
      </section>)}
    </div>
  );
}
