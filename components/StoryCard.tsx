import type { CSSProperties } from "react";
import Image from "next/image";
import type { Story } from "../content/stories";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

type StoryCardProps = {
  story: Story;
  inlinePhoto?: boolean;
  lead?: boolean;
  columns?: number;
  outletRole?: string;
};

export default function StoryCard({ story, inlinePhoto, lead, columns, outletRole }: StoryCardProps) {
  const Frame = inlinePhoto ? "figure" : "div";
  const Caption = inlinePhoto ? "figcaption" : "div";
  const desktopWidth = (columns ?? 8) / 24;
  let photoSizes = `(max-width: 374px) 36vw, (max-width: 899px) 48vw, (max-width: 1199px) ${Math.ceil(desktopWidth * 100)}vw, ${Math.ceil(desktopWidth * 1036)}px`;
  if (lead) {
    photoSizes = "(max-width: 599px) 94vw, (max-width: 1199px) 54vw, 540px";
  }
  if (story.format) photoSizes = "(max-width: 599px) 38vw, (max-width: 1199px) 28vw, 260px";

  return (
    <li className={lead ? "lead-clip" : undefined} data-columns={columns} data-format={story.format}
      style={columns ? ({ "--gallery-span": columns } as CSSProperties) : undefined}>
      <a href={story.url} target="_blank" rel="noopener noreferrer" className="clip"
        data-story={story.id} aria-labelledby={`title-${story.id}`}
        aria-describedby={story.contribution ? `credit-${story.id}` : undefined}>
        <Frame>
          {inlinePhoto && (
            <div className="clip-photo">
              <Image src={story.image} alt="" width={story.imageSize[0]} height={story.imageSize[1]} sizes={photoSizes} />
            </div>
          )}
          <Caption className="clip-copy">
            {story.format && <span className="clip-format">{story.format}</span>}
            <h4 id={`title-${story.id}`}>{story.title}</h4>
            {story.dek && <p>{story.dek}</p>}
            {story.contribution && <p id={`credit-${story.id}`}>{story.contribution}</p>}
            <div className="clip-meta">
              <time dateTime={story.date}>{monthYear.format(new Date(story.date))}</time>
              {story.role && story.role !== outletRole && <span>{story.role}</span>}
            </div>
          </Caption>
        </Frame>
        <span className="clip-read" aria-hidden="true"><span className="clip-read-arrow">→</span></span>
      </a>
    </li>
  );
}
