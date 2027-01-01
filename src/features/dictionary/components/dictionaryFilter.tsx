import { Icon } from "@iconify/react";
import { badgeVariants } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
      <div className="mx-auto max-w-6xl space-y-2 px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <Icon
              icon="ic:baseline-search"
              className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-label="辞書を検索"
              placeholder="辞書を検索"
              className="h-10 w-full rounded-md border border-input bg-transparent pr-3 pl-10 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-10">
                タグ
                <Icon icon="ic:baseline-arrow-drop-down" className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))]"
            >
              {tags.map((tag) => (
                <DropdownMenuCheckboxItem
                  key={tag}
                  checked={selectedTags.includes(tag)}
                  onCheckedChange={() => onToggleTag(tag)}
                  // 続けて選べるように、選択してもメニューを閉じない
                  onSelect={(e) => e.preventDefault()}
                >
                  {tag}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <output className="w-12 shrink-0 text-right text-sm text-muted-foreground tabular-nums">
            {count}件
          </output>
        </div>
        {selectedTags.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="選択中のタグ">
            {selectedTags.map((tag) => (
              <li key={tag} className="flex">
                <button
                  type="button"
                  onClick={() => onToggleTag(tag)}
                  aria-label={`${tag}の絞り込みを解除`}
                  className={cn(
                    badgeVariants({ variant: "secondary" }),
                    "cursor-pointer py-1 pr-2 pl-3",
                  )}
                >
                  {tag}
                  <Icon icon="ic:baseline-close" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </search>
  );
}
