// Boost X entry: publish the list of X posts that carry the play code.
// The grader reads /output/POSTS.json; keep this program dependency-free
// so it runs in a clean sandbox with no install step and no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const postsUrl = new URL("./POSTS.json", import.meta.url);
const parsed = JSON.parse(readFileSync(postsUrl, "utf8")) as {
  posts?: unknown;
};
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must list at least one X post URL");
}
if (parsed.posts.length > 4) {
  // The bounty counts at most four posts per entry; fail loudly here
  // instead of letting the grader silently drop the extras.
  throw new Error("POSTS.json lists more than the four posts allowed");
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  // Each listed post must answer a different pool post, so a repeated
  // URL can only be a paste error; refuse it before submission.
  throw new Error("POSTS.json lists the same X post URL twice");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`Not an X post URL: ${String(post)}`);
  }
}

mkdirSync("/output", { recursive: true });
copyFileSync(postsUrl, "/output/POSTS.json");
console.log(`POSTS.json copied (${parsed.posts.length} post)`);
