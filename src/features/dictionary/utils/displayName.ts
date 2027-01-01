import type { Dictionary } from "./loadDictionaries";

/** 名前はファイル名に由来し、アンダーバーは半角スペースを表す */
export const displayName = (dictionary: Dictionary) =>
  dictionary.name.replaceAll("_", " ");
