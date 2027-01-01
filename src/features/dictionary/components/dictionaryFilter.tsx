import { Icon } from "@iconify/react";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type DictionaryFilterProps = {
  query: string;
  onQueryChange: (query: string) => void;
  tags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  count: number;
};

export function DictionaryFilter({
  query,
  onQueryChange,
  tags,
  selectedTags,
  onToggleTag,
  count,
}: DictionaryFilterProps) {
  return (
    <search className="sticky top-0 z-10 block border-b bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 md:px-8 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1">
            <Icon
              icon="ic:baseline-search"
              className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-label="辞書を検索"
              placeholder="名前やパターンで検索"
              className="h-10 w-full rounded-md border border-input bg-transparent pr-3 pl-10 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>
          <output className="w-12 shrink-0 text-right text-sm text-muted-foreground tabular-nums">
            {count}件
          </output>
        </div>
        <fieldset className="-mx-1 flex min-w-0 gap-2 overflow-x-auto p-1">
          <legend className="sr-only">タグで絞り込み</legend>
          {tags.map((tag) => {
            const selected = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleTag(tag)}
                className={cn(
                  badgeVariants({ variant: selected ? "default" : "outline" }),
                  "cursor-pointer px-3 py-1",
                  !selected && "hover:bg-accent",
                )}
              >
                {tag}
              </button>
            );
          })}
        </fieldset>
      </div>
    </search>
  );
}
