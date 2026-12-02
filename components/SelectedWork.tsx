import { featuredStoryIds, stories, type Story } from "../content/stories";
import StoryCard from "./StoryCard";

export default function SelectedWork() {
  const [lead, ...supportingStories] = featuredStoryIds
    .map((id) => stories.find((story) => story.id === id))
    .filter((story): story is Story => story !== undefined);

  if (!lead) return null;

  return (
    <section className="container selected-work" aria-labelledby="selected-work-title">
      <header className="selected-work-header">
        <h2 id="selected-work-title">Selected work</h2>
        <a href="#story-index">Browse all {stories.length} stories <span aria-hidden="true">↓</span></a>
      </header>

      <div className="selected-work-grid">
        <StoryCard story={lead} layout="lead" />
        <div className="selected-work-supporting">
          {supportingStories.map((story) => (
            <StoryCard key={story.id} story={story} layout="supporting" />
          ))}
        </div>
      </div>
    </section>
  );
}
