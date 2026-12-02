import Image from "next/image";
import type { Story } from "../content/stories";

function formatMonthYear(dateString: string) {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function StoryCard({
  story,
  layout,
}: {
  story: Story;
  layout: "lead" | "supporting";
}) {
  const formattedDate = formatMonthYear(story.date);
  const titleId = `featured-${story.id}`;

  return (
    <a
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`story-card story-card--${layout}`}
      aria-labelledby={titleId}
    >
      {story.imageFit !== "contain" && (
        <div className="story-card-image">
          <Image
            src={story.image}
            alt=""
            fill
            sizes={layout === "lead"
              ? "(max-width: 768px) 90vw, (max-width: 1200px) 55vw, 640px"
              : "(max-width: 768px) 90vw, (max-width: 1200px) 34vw, 420px"}
          />
        </div>
      )}

      <p className="story-card-meta">
        {story.outlet}
        {story.format && ` · ${story.format}`}
        {formattedDate && <> · <time dateTime={story.date}>{formattedDate}</time></>}
      </p>
      <h3 id={titleId}>{story.title}</h3>
      {story.dek && <p className="story-card-dek">{story.dek}</p>}
    </a>
  );
}

export function StoryIndexEntry({ story, outletRole }: { story: Story; outletRole?: string }) {
  const formattedDate = formatMonthYear(story.date);
  const specificRole = story.role !== outletRole ? story.role : undefined;
  const detail = story.format ?? specificRole;
  const titleId = `indexed-${story.id}`;

  return (
    <li>
      <a href={story.url} target="_blank" rel="noopener noreferrer" className="story-index-entry" aria-labelledby={titleId}>
        <div className="story-index-copy">
          <h4 id={titleId}>{story.title}</h4>
          {story.dek && <p className="story-index-dek">{story.dek}</p>}
        </div>
        <div className="story-index-meta">
          {detail && <span>{detail}</span>}
          {formattedDate && <time dateTime={story.date}>{formattedDate}</time>}
        </div>
        <span className="story-index-arrow" aria-hidden="true">↗</span>
      </a>
    </li>
  );
}
