import { copyFileSync, mkdirSync } from "node:fs";

// makefun anchor 7d7eb97e90f43c377be2124e4b3ddd91b21872b2 round 1
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.txt", import.meta.url), `${outDir}/entry.txt`);
