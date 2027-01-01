/// <reference types="vite/client" />

declare module "virtual:dictionaries" {
  const dictionaries: import("./features/dictionary/utils/loadDictionaries").Dictionary[];
  export default dictionaries;
}
