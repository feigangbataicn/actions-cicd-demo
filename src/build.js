import { mkdirSync, writeFileSync } from "node:fs";
import { formatGreeting } from "./greet.js";

mkdirSync("dist", { recursive: true });

const message = formatGreeting("GitHub Actions v3.0 ");
const builtAt = new Date().toISOString();

const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CI/CD 练习站点</title>
  </head>
  <body>
    <h1>${message}</h1>
    <p>构建时间（UTC）：${builtAt}</p>
  </body>
</html>
`;

writeFileSync("dist/index.html", html, "utf8");
console.log("Build complete: dist/index.html");
