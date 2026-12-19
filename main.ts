import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as { handle: string; posts: string[] };

console.log(data.handle);
for (const post of data.posts) console.log(post);
