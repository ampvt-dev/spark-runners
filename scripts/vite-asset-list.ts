/**
 * A tiny Vite plugin that lists the art and sound files in public/assets.
 *
 * Game code imports the list like this:
 *     import presentFiles from 'virtual:asset-files';
 *
 * The loader then only asks for files that really exist (no 404 errors), and
 * anything missing gets a placeholder shape. While `npm run dev` is running,
 * adding or deleting a file reloads the game automatically.
 */
import type { Plugin, ViteDevServer } from 'vite';
import { existsSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const VIRTUAL_ID = 'virtual:asset-files';
const RESOLVED_ID = '\0' + VIRTUAL_ID;
const MEDIA = /\.(png|jpe?g|webp|mp3|m4a|ogg|wav)$/i;

/** Every media file under `dir`, including subfolders. */
function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return MEDIA.test(entry.name) ? [full] : [];
  });
}

export function assetListPlugin(): Plugin {
  let publicDir = '';

  const listFiles = () =>
    walk(join(publicDir, 'assets')).map((file) => relative(publicDir, file).split(sep).join('/'));

  return {
    name: 'spark-asset-list',

    configResolved(config) {
      publicDir = config.publicDir;
    },

    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },

    load(id) {
      return id === RESOLVED_ID ? `export default ${JSON.stringify(listFiles())};` : undefined;
    },

    configureServer(server: ViteDevServer) {
      const assetsDir = join(publicDir, 'assets');
      server.watcher.add(assetsDir);

      const onChange = (file: string) => {
        if (!file.startsWith(assetsDir) || !MEDIA.test(file)) return;
        const graph = server.environments?.client?.moduleGraph ?? server.moduleGraph;
        const mod = graph.getModuleById(RESOLVED_ID);
        if (mod) graph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', onChange);
      server.watcher.on('unlink', onChange);
    },
  };
}
