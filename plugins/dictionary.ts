import path from "node:path";
import type { Plugin } from "vite";
import { loadDictionaries } from "../src/features/dictionary/utils/loadDictionaries.ts";

const ID = "virtual:dictionaries";
const RESOLVED = `\0${ID}`;
const dataDir = path.resolve("_data/proofdict");

export function dictionary(): Plugin {
  return {
    name: "proof-dictionary",
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    async load(id) {
      if (id !== RESOLVED) return;
      return `export default ${JSON.stringify(await loadDictionaries())}`;
    },
    async generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "dictionary.json",
        source: JSON.stringify(await loadDictionaries()),
      });
    },
    configureServer(server) {
      server.watcher.add(dataDir);
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(dataDir + path.sep)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      });
      server.middlewares.use("/dictionary.json", async (_req, res, next) => {
        try {
          const body = JSON.stringify(await loadDictionaries());
          res.setHeader("Content-Type", "application/json");
          res.end(body);
        } catch (e) {
          next(e);
        }
      });
    },
  };
}
