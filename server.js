import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const port = Number(process.env.PORT || 4173);
const distDir = resolve("dist");

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const normalized = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  return join(distDir, normalized === "/" ? "index.html" : normalized);
}

const server = createServer(async (request, response) => {
  if (!existsSync(distDir)) {
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Build output not found. Run npm run build first.");
    return;
  }

  const requestedPath = safePath(request.url || "/");
  const filePath = requestedPath.startsWith(distDir) ? requestedPath : join(distDir, "index.html");
  const fallbackPath = join(distDir, "index.html");

  try {
    const fileStat = await stat(filePath);
    const finalPath = fileStat.isDirectory() ? join(filePath, "index.html") : filePath;
    response.writeHead(200, {
      "Content-Type": contentTypes[extname(finalPath)] || "application/octet-stream"
    });
    createReadStream(finalPath).pipe(response);
  } catch {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    createReadStream(fallbackPath).pipe(response);
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`AI Discharge Summary Assistant listening on port ${port}`);
});
