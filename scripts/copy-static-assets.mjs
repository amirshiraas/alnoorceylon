import { cp, copyFile, mkdir } from "node:fs/promises";

await mkdir("dist", { recursive: true });
await cp("pics", "dist/pics", { recursive: true, force: true });
await copyFile("CNAME", "dist/CNAME");
