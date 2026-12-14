import { build } from "esbuild";
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { glassArtwork } from "./glass-artwork.mjs";
import { laurelArtwork } from "./laurel-artwork.mjs";
import { pixelArtwork } from "./pixel-artwork.mjs";
const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(directory);
const artwork = { Glass: glassArtwork(), "Laurel Court": laurelArtwork(), "Pixel Blitz": pixelArtwork() };
for (const [name, folder] of [
  ["Cburnett", "cburnett"],
  ["Merida", "merida"],
  ["Chessnut", "chessnut"],
  ["Fantasy", "fantasy"],
  ["RhosGFX", "rhosgfx"],
  ["Spatial", "spatial"],
  ["Firi", "firi"],
  ["Kiwen Suwi", "kiwen-suwi"],
]) {
  const source = path.join(root, "public/pieces", folder);
  artwork[name] = {};
  for (const file of (await readdir(source)).sort()) {
    if (!/^[wb][KQRBNP]\.svg$/.test(file)) continue;
    artwork[name][path.basename(file, ".svg")] =
      "data:image/svg+xml;base64," +
      (await readFile(path.join(source, file))).toString("base64");
  }
  if (Object.keys(artwork[name]).length !== 12)
    throw Error(`Expected twelve pieces for ${name}.`);
}
const sample =
  "data:image/gif;base64," +
  (await readFile(path.join(directory, "fork.gif"))).toString("base64");
const reactionFolder = path.join(directory, "reactions");
const reactionInfo = JSON.parse(
  await readFile(path.join(reactionFolder, "index.json"), "utf8"),
);
const reactions = await Promise.all(
  reactionInfo.map(async ({ caption, color, ...info }) => ({
    ...info,
    gif:
      "data:image/gif;base64," +
      (await readFile(path.join(reactionFolder, info.id + ".gif"))).toString(
        "base64",
      ),
    poster:
      "data:image/webp;base64," +
      (await readFile(path.join(reactionFolder, info.id + ".webp"))).toString(
        "base64",
      ),
  })),
);
const { outputFiles } = await build({
  entryPoints: [path.join(directory, "src/main.tsx")],
  bundle: true,
  write: false,
  minify: true,
  target: "chrome110",
  platform: "browser",
  format: "iife",
  define: {
    BUILTIN_PIECES: JSON.stringify(artwork),
    EXAMPLE_GIF: JSON.stringify(sample),
    BUILTIN_REACTIONS: JSON.stringify(reactions),
    "process.env.NODE_ENV": '"production"',
  },
  legalComments: "inline",
});
const style = await readFile(path.join(directory, "src/styles.css"), "utf8");
const noticePaths = [
  "LICENSE",
  "docs/licenses/CBURNETT-GPL-2.0-or-later.txt",
  "docs/licenses/MERIDA-GPL-2.0-or-later.txt",
  "docs/licenses/CHESSNUT-APACHE-2.0.txt",
  "docs/licenses/FANTASY-MIT.txt",
  "docs/licenses/FIRI-CC-BY-4.0.txt",
  "docs/THIRD_PARTY.md",
  "obs-board/NEO-ARTWORK-NOTICE.txt",
  "obs-board/PIECE-ARTWORK-NOTICE.txt",
  "node_modules/chess.js/LICENSE",
  "node_modules/lucide-react/LICENSE",
  "node_modules/react/LICENSE",
  "node_modules/react-dom/LICENSE",
  "node_modules/scheduler/LICENSE",
  "node_modules/three/LICENSE",
  "node_modules/zod/LICENSE",
];
const notices = (
  await Promise.all(
    noticePaths.map(async (file) => `${file}\n${await readFile(path.join(root, file), "utf8")}`),
  )
).join("\n\n");
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:">
<title>OBS Chess Board</title>
<style>${style}</style>
</head>
<body>
<div id="app"></div>
<script>${outputFiles[0].text.replace(/<\/script/gi, "<\\/script")}</script>
<template id="license-notices"><pre>${notices.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</pre></template>
</body>
</html>
`;
const output = path.join(directory, "obs-chess-board.html");
await writeFile(output, html);
console.log(`Built ${output} (${Buffer.byteLength(html)} bytes)`);
