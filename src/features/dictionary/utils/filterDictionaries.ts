import type { Dictionary } from "./loadDictionaries";

const normalize = (text: string) => text.normalize("NFKC").toLowerCase();

/** 検索語（空白区切り）と選択タグのすべてに一致する項目を返す */
export function filterDictionaries<T extends Dictionary>(
  dictionaries: T[],
  query: string,
  tags: string[],
): T[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return dictionaries.filter((d) => {
    if (!tags.every((tag) => d.tags?.includes(tag))) return false;
    const text = normalize(
      [d.name, d.expected, d.description, ...d.patterns].join("\n"),
    );
    return words.every((word) => text.includes(word));
  });
}
