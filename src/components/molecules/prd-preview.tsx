import { Icon } from "@/components/atoms/icon";
import type { Messages } from "@/messages/en";

function Stories({ stories, className }: { stories: string[]; className: string }) {
  return (
    <ul className={`text-20 ${className}`}>
      {stories.map((story) => (
        <li key={story} className="flex items-center gap-2.5">
          <Icon name="check" className="size-3.5 shrink-0" />
          {story}
        </li>
      ))}
    </ul>
  );
}

export function PrdPreview({
  title,
  problemLabel,
  problem,
  usersLabel,
  users,
  storiesLabel,
  stories,
  shortStories,
}: Messages["hero"]["preview"]) {
  return (
    <figure aria-label={title} className="mt-11 lg:mt-8">
      <p className="text-20 font-bold text-teal lg:font-display lg:text-39 lg:leading-[1.2] lg:font-semibold lg:text-ink">
        {title}
      </p>
      <Stories stories={shortStories} className="mt-2 leading-[1.7] lg:hidden" />
      <div className="mt-7 hidden grid-cols-[1fr_1fr] gap-12 text-20 lg:grid xl:grid-cols-[23.75rem_1fr] xl:gap-15">
        <div>
          <p className="font-bold text-teal">{problemLabel}</p>
          <p className="mt-0.5 leading-[1.45]">{problem}</p>
          <p className="mt-11.5 font-bold text-teal">{usersLabel}</p>
          <p className="mt-0.5">{users}</p>
        </div>
        <div>
          <p className="font-bold text-teal">{storiesLabel}</p>
          <Stories stories={stories} className="leading-[2.1]" />
        </div>
      </div>
    </figure>
  );
}
