import dictionaries from "virtual:dictionaries";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Toc from "@/components/toc/toc";
import { Button } from "@/components/ui/button";
import { DictionaryFilter } from "@/features/dictionary/components/dictionaryFilter";
import { DictionaryItem } from "@/features/dictionary/components/dictionaryItem";
import { filterDictionaries } from "@/features/dictionary/utils/filterDictionaries";
import { mount } from "@/mount";

const allTags = [...new Set(dictionaries.flatMap((d) => d.tags ?? []))];

// 同じIDを持つ辞書があるため、2件目以降は連番を付けてリンク先を区別する
const seenIds = new Map<string, number>();
const anchorIds = new Map(
  dictionaries.map((d) => {
    const n = (seenIds.get(d.id) ?? 0) + 1;
    seenIds.set(d.id, n);
    return [d.name, n === 1 ? d.id : `${d.id}-${n}`];
  }),
);

function Home() {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(
    () => filterDictionaries(dictionaries, deferredQuery, selectedTags),
    [deferredQuery, selectedTags],
  );

  useEffect(() => {
    // 一覧はJSで描画されるため、ブラウザ標準のハッシュ移動が効かない
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  const changeQuery = (next: string) => {
    setQuery(next);
    window.scrollTo({ top: 0 });
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <DictionaryFilter
        query={query}
        onQueryChange={changeQuery}
        tags={allTags}
        selectedTags={selectedTags}
        onToggleTag={toggleTag}
        count={filtered.length}
      />
      <main className="mx-auto flex max-w-6xl gap-10 px-4 py-8 md:px-8">
        <div className="dict min-w-0 flex-1">
          {filtered.map((d) => (
            <DictionaryItem
              dictionary={d}
              anchorId={anchorIds.get(d.name) ?? d.id}
              key={d.name}
            />
          ))}
          {filtered.length === 0 && (
            <div className="space-y-4 py-16 text-center">
              <p>一致する項目がありません。</p>
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setSelectedTags([]);
                }}
              >
                条件をクリア
              </Button>
            </div>
          )}
        </div>
        <div className="hidden w-52 shrink-0 lg:block">
          <Toc key={filtered.map((d) => d.name).join("\n")} />
        </div>
      </main>
    </>
  );
}

mount(<Home />);
