import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as { posts: string[] };

for (const post of data.posts) console.log(post);
